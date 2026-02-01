import { Request, Response, NextFunction } from 'express';
import { recordService } from '../services/recordService';

export const aiSearchRecords = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { query } = req.body;
        if (!query) {
            res.status(400).json({ message: 'Query is required' });
            return;
        }

        const results = await recordService.aiSearch(query);
        res.json(results);
    } catch (error) {
        next(error);
    }
};

export const uploadSearch = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.file) {
            res.status(400).json({ message: 'File is required' });
            return;
        }

        // Pass the file path to the service
        const results = await recordService.ocrAndSearch(req.file.path);
        res.json(results);
    } catch (error) {
        next(error);
    }
};

export const searchRecords = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const records = await recordService.searchRecords(req.query);
        res.json(records);
    } catch (error) {
        next(error);
    }
};

export const getRecordById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const record = await recordService.getRecordById(req.params.id);
        if (!record) {
            res.status(404).json({ message: 'Record not found' });
            return;
        }
        res.json(record);
    } catch (error) {
        next(error);
    }
};
