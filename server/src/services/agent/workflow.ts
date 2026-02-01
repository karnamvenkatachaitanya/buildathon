import { Grievance, Record } from '../../models/Schemas';
import { exec } from 'child_process';
import util from 'util';
import path from 'path';
import fs from 'fs';

const execPromise = util.promisify(exec);

// --- Configuration ---
const PYTHON_CMD = 'python'; // Or 'python3' based on env
const OCR_SCRIPT = path.join(__dirname, 'ocr_engine.py');
const TTS_SCRIPT = path.join(__dirname, 'tts_engine.py');
const OLLAMA_URL = process.env.OLLAMA_API_URL || 'http://localhost:11434/api/generate';

// --- Helper: Call Ollama ---
// --- Helper: Call Ollama ---
export async function chatWithOllama(prompt: string, model: string = 'qwen2.5:1.5b'): Promise<string> {
    try {
        const response = await fetch(OLLAMA_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: model,
                prompt: prompt,
                stream: false
            })
        });

        const data = await response.json();
        return data.response ? data.response.trim() : "AI unavailable";
    } catch (e) {
        console.error("Ollama connection failed", e);
        return "I could not analyze this request due to system unavailability.";
    }
}

// --- Main Workflow ---
export const runAgentWorkflow = async (grievanceId: string) => {
    console.log(`[Agent] Starting workflow for ${grievanceId}`);

    try {
        const grievance = await Grievance.findById(grievanceId);
        if (!grievance) throw new Error("Grievance not found");

        // 1. OCR Step
        console.log(`[Agent] Running OCR on ${grievance.image_url}`);
        // Ensure image path is absolute/resolvable
        // This assumes image_url is stored relative to uploads, adjusting path might be needed
        const imagePath = path.resolve(process.cwd(), grievance.image_url);

        let extractedText = "";
        try {
            const { stdout } = await execPromise(`${PYTHON_CMD} "${OCR_SCRIPT}" "${imagePath}"`);
            extractedText = stdout.trim();
        } catch (err: any) {
            console.error("OCR Failed:", err.message);
            extractedText = "[OCR Failed] Manual review required.";
        }

        grievance.ocr_text = extractedText;
        await grievance.save();

        // 2. Classification Step (LLM)
        console.log(`[Agent] Classifying...`);
        const classificationPrompt = `
        Analyze the following grievance text regarding a land issue. 
        Classify it into exactly one of these categories: 'Correction', 'Passbook', 'Land Dispute', 'Other'.
        Only output the category name.
        
        Text: "${extractedText}"
        `;

        const aiCategory = await chatWithOllama(classificationPrompt);
        // Optional: Update category if confident, or store as suggestion. 
        // For now, let's trust the user's initial pick or map it if "Other".
        if (grievance.category === 'Other' && ['Correction', 'Passbook', 'Land Dispute'].includes(aiCategory)) {
            grievance.category = aiCategory as any;
        }

        // 3. Verification Step (DB Check)
        // Extract survey number using regex from text if not provided (Advanced) 
        // OR assume user provided survey number input stored elsewhere? 
        // For this demo, let's try to extract 4 digit text that looks like a survey no or use a mock.
        // Actually, let's scan the OCR text for a pattern like "Survey No: X" or just check description

        // Simple logic: Scan text for numeric survey number pattern or basic regex
        const surveyMatch = extractedText.match(/Survey\s*(?:No|Number)?\.?\s*(\d+\/?\d*)/i);
        const claimedSurvey = surveyMatch ? surveyMatch[1] : null;

        let verificationStatus = false;

        if (claimedSurvey) {
            const record = await Record.findOne({ survey_number: claimedSurvey });
            if (record) verificationStatus = true;
        }

        grievance.is_verified = verificationStatus;
        await grievance.save();

        // 4. Summarization Step (LLM)
        console.log(`[Agent] Summarizing...`);
        const summaryPrompt = `
        You are a government AI assistant. Summarize this grievance in 2 professional sentences for the Revenue Officer.
        Include verify status: ${verificationStatus ? "Verified Record Found" : "Record Not Found"}.
        
        Text: "${extractedText}"
        Petitioner: ${grievance.petitioner_name}
        `;

        const summary = await chatWithOllama(summaryPrompt);
        grievance.ai_summary = summary;
        await grievance.save();

        // 5. TTS Step
        console.log(`[Agent] Generating Audio...`);
        const timestamp = Date.now();
        const audioFilename = `summary_${grievanceId}_${timestamp}.mp3`;
        const audioPath = path.join(process.cwd(), 'uploads', 'audio', audioFilename);

        // Ensure dir exists
        fs.mkdirSync(path.dirname(audioPath), { recursive: true });

        try {
            await execPromise(`${PYTHON_CMD} "${TTS_SCRIPT}" "${summary.replace(/"/g, '\\"')}" "${audioPath}"`);
            grievance.audio_url = `/uploads/audio/${audioFilename}`;
        } catch (err: any) {
            console.error("TTS Failed:", err.message);
        }

        grievance.status = 'VRO_Verified'; // Auto-move to verified if workflow complete? Or keep Logged?
        // Let's keep it 'Logged' but enriched, or move to 'VRO_Verified' if checking is done.
        // Let's say Agent completes preliminary work -> Ready for VRO.

        await grievance.save();
        console.log(`[Agent] Workflow Complete for ${grievanceId}`);

    } catch (e) {
        console.error("Workflow Error:", e);
    }
};
