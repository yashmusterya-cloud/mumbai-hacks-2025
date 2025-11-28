import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password, role } = req.body;

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user || user.password !== password) { // Simple password check for hackathon
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// Register (for testing/demo)
router.post('/register', async (req, res) => {
    try {
        const { email, password, name, role } = req.body;

        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const user = await prisma.user.create({
            data: {
                email,
                password,
                name,
                role: role || 'sales'
            }
        });

        res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Mock Social Auth
router.post('/social', async (req, res) => {
    const { provider } = req.body;
    // Mock successful login for demo
    res.json({
        user: {
            id: 'mock-social-id',
            email: `user@${provider}.com`,
            name: `Mock ${provider} User`,
            role: 'sales'
        }
    });
});

export default router;
