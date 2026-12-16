const { getSystemStatus } = require('../app');

describe('System Status Unit Tests', () => {
    test('returns operational status', () => {
        expect(getSystemStatus().status).toBe('Operational');
    });

    test('returns correct service name', () => {
        expect(getSystemStatus().service)
            .toBe('IT System Status Dashboard');
    });
});
