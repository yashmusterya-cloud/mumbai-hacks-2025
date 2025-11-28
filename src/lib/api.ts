const API_URL = 'http://localhost:3001/api';

export const api = {
    async analyzeRFP(content: string, title?: string) {
        const response = await fetch(`${API_URL}/rfp/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content, title }),
        });

        if (!response.ok) {
            throw new Error('Failed to analyze RFP');
        }

        return response.json();
    },

    async getRFPs() {
        const response = await fetch(`${API_URL}/rfp`);
        if (!response.ok) {
            throw new Error('Failed to fetch RFPs');
        }
        return response.json();
    },

    async getRFP(id: string) {
        const response = await fetch(`${API_URL}/rfp/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch RFP');
        }
        return response.json();
    },

    async login(credentials: any) {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });
        if (!response.ok) throw new Error('Login failed');
        return response.json();
    },

    async register(data: any) {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Registration failed');
        return response.json();
    },

    async socialAuth(provider: string) {
        const response = await fetch(`${API_URL}/auth/social`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ provider }),
        });
        if (!response.ok) throw new Error('Social auth failed');
        return response.json();
    }
};
