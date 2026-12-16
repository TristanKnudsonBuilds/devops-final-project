const request = require('supertest');
const { app } = require('../app');

describe('Application Integration Tests', () => {
    test('GET / returns the dashboard', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain('IT System Status Dashboard');
    });

    test('GET /health returns operational status', async () => {
        const response = await request(app).get('/health');
        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('Operational');
    });
});
