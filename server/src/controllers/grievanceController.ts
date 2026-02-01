import { Request, Response, NextFunction } from 'express';
import { grievanceService } from '../services/grievanceService';
import { auditService } from '../services/auditService';
import { exec } from 'child_process';
import util from 'util';
import path from 'path';
import fs from 'fs';
import { chatWithOllama } from '../services/agent/workflow';

const debugLog = (msg: string) => {
    fs.appendFileSync(path.join(process.cwd(), 'server_debug.log'), `[${new Date().toISOString()}] ${msg}\n`);
};

export const submitGrievance = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.file) {
            res.status(400).json({ message: 'Image is required' });
            return;
        }

        const grievance = await grievanceService.createGrievance(req.body, `/uploads/${req.file.filename}`);

        // Log Submission
        // Assuming req.body contains petitioner info, but ideally we'd have a user ID from auth middleware if logged in
        // For public submission, we might log 'Public' as role
        const ip = req.headers['x-forwarded-for'] as string || req.socket.remoteAddress;
        await auditService.logAction('SUBMIT_GRIEVANCE', 'PUBLIC_USER', 'citizen', { grievanceId: (grievance as any)._id }, ip);

        res.status(201).json({ message: 'Grievance submitted successfully', grievance });
    } catch (error) {
        next(error);
    }
};

export const getGrievanceById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const grievance = await grievanceService.getGrievanceById(req.params.id);
        if (!grievance) {
            res.status(404).json({ message: 'Grievance not found' });
            return;
        }
        res.json(grievance);
    } catch (error) {
        next(error);
    }
};

export const getGrievances = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { role, district, mandal, village, status } = req.query;

        const filters: any = { status, district, mandal, village };

        // Role-based logic (simplified)
        if (role === 'vro' && village) {
            filters.village = village;
        } else if (role === 'mro' && mandal) {
            filters.mandal = mandal;
        }

        const grievances = await grievanceService.getGrievances(filters);
        res.json(grievances);
    } catch (error) {
        next(error);
    }
};

// --- Helper for OCR (Duplicated from recordService to keep controllers independent for now) ---
const execPromise = util.promisify(exec);
const PYTHON_CMD = 'python';
const OCR_SCRIPT = path.join(__dirname, '../services/agent/ocr_engine.py');

export const analyzeGrievance = async (req: Request, res: Response, next: NextFunction) => {
    try {
        debugLog("Request received at analyzeGrievance");
        if (!req.file) {
            debugLog("No file uploaded");
            res.status(400).json({ message: 'Image is required' });
            return;
        }

        const filePath = path.join(process.cwd(), 'uploads', req.file.filename);
        debugLog(`Running OCR on ${filePath}`);

        // 1. Run EasyOCR
        let extractedText = "";
        try {
            debugLog("Executing Python script...");
            const { stdout, stderr } = await execPromise(`${PYTHON_CMD} "${OCR_SCRIPT}" "${filePath}"`, { timeout: 120000 });
            if (stderr) debugLog(`OCR Stderr: ${stderr}`);
            extractedText = stdout.trim();
            debugLog(`OCR Output Length: ${extractedText.length}`);
            debugLog(`OCR Output Content Preview: ${extractedText.substring(0, 50)}...`);
        } catch (e: any) {
            debugLog(`OCR Promise Failed: ${e.message}`);
            console.error("OCR Failed Execution:", e.message);
            res.status(500).json({ message: 'OCR process failed/timed out. ' + e.message });
            return;
        }

        if (!extractedText || extractedText.length < 5) {
            debugLog("OCR returned empty/short text");
            res.status(400).json({ message: 'No legible text found in document' });
            return;
        }

        debugLog("Sending to LLM...");

        // 2. LLM Extraction
        const prompt = `
        You are a data entry assistant for a government office. 
        Read the following text from a physical grievance letter and extract structured data.
        
        Text: "${extractedText.substring(0, 1000)}"

        Return ONLY a JSON object with these keys: 
        - petitioner_name (Person name found)
        - complaint_type (One of: "Land Dispute", "Mutation", "Financial", "General", "Certificate")
        - village (Village name if mentioned, else "Unknown")
        - urgency (High if mentions death/severe loss, else Medium)
        - description (A clear 1-2 sentence summary of the issue)
        `;

        let analysis = {};
        try {
            const llmResponse = await chatWithOllama(prompt);
            debugLog(`LLM Response: ${llmResponse.substring(0, 100)}...`);
            const jsonMatch = llmResponse.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                analysis = JSON.parse(jsonMatch[0]);
                debugLog("LLM Parse Success");
            } else {
                debugLog("LLM Regex Match Failed");
            }
        } catch (e: any) {
            debugLog(`LLM Error: ${e.message}`);
        }

        res.json({
            original_text: extractedText,
            extracted_data: analysis,
            image_path: `/uploads/${req.file.filename}`
        });
        debugLog("Response sent successfully");

    } catch (error: any) {
        debugLog(`Top Level Error: ${error.message}`);
        next(error);
    }
};

export const updateGrievanceStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { status } = req.body;
        // In real app, get user ID from req.user
        const userId = "OFFICIAL_ID";
        const userRole = "OFFICIAL";

        const grievance = await grievanceService.updateGrievanceStatus(req.params.id, status);
        if (!grievance) {
            res.status(404).json({ message: 'Grievance not found' });
            return;
        }

        const ip = req.headers['x-forwarded-for'] as string || req.socket.remoteAddress;
        await auditService.logAction('UPDATE_STATUS', userId, userRole, { grievanceId: req.params.id, newStatus: status }, ip);

        res.json(grievance);
    } catch (error) {
        next(error);
    }
};
