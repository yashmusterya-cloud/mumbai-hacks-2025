import express from 'express';
import { PrismaClient } from '@prisma/client';
import { GeminiService } from '../services/gemini.service';

const router = express.Router();
const prisma = new PrismaClient();

// Create and analyze RFP
router.post('/analyze', async (req, res) => {
    try {
        const { content, title } = req.body;

        if (!content) {
            return res.status(400).json({ error: 'Content is required' });
        }

        // 1. Save RFP to database
        const rfp = await prisma.rFP.create({
            data: {
                title: title || 'Untitled RFP',
                content,
                status: 'PROCESSING'
            }
        });

        // 2. Analyze with Gemini
        const analysis = await GeminiService.analyzeRFP(content);

        // 3. Generate Agent Responses
        const salesResponse = await GeminiService.generateAgentResponse('SALES', analysis);
        const technicalResponse = await GeminiService.generateAgentResponse('TECHNICAL', analysis);
        const pricingResponse = await GeminiService.generateAgentResponse('PRICING', analysis);

        // 4. Save Agent Responses
        await prisma.agentResponse.createMany({
            data: [
                { rfpId: rfp.id, agentType: 'MAIN', content: JSON.stringify(analysis) },
                { rfpId: rfp.id, agentType: 'SALES', content: salesResponse },
                { rfpId: rfp.id, agentType: 'TECHNICAL', content: technicalResponse },
                { rfpId: rfp.id, agentType: 'PRICING', content: pricingResponse }
            ]
        });

        // 5. Update RFP status
        const updatedRFP = await prisma.rFP.update({
            where: { id: rfp.id },
            data: { status: 'COMPLETED' },
            include: { agentResponses: true }
        });

        res.json(updatedRFP);

    } catch (error) {
        console.error('Error processing RFP:', error);
        res.status(500).json({ error: 'Failed to process RFP' });
    }
});

// Get all RFPs
router.get('/', async (req, res) => {
    try {
        const rfps = await prisma.rFP.findMany({
            orderBy: { createdAt: 'desc' },
            include: { agentResponses: true }
        });
        res.json(rfps);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch RFPs' });
    }
});

// Get single RFP
router.get('/:id', async (req, res) => {
    try {
        const rfp = await prisma.rFP.findUnique({
            where: { id: req.params.id },
            include: { agentResponses: true }
        });
        if (!rfp) {
            return res.status(404).json({ error: 'RFP not found' });
        }
        res.json(rfp);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch RFP' });
    }
});

export default router;
