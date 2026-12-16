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

describe('Additional Application Tests', () => {
    test('health endpoint returns JSON', async () => {
        const response = await request(app).get('/health');
        expect(response.headers['content-type'])
            .toMatch(/application\/json/);
    });

    test('unknown endpoint returns 404', async () => {
        const response = await request(app).get('/unknown');
        expect(response.statusCode).toBe(404);
    });

    test('dashboard displays the author name', async () => {
        const response = await request(app).get('/');
        expect(response.text).toContain('Tristan Knudson');
    });
});
