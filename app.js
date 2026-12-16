const express = require('express');
const app = express();

function getSystemStatus() {
    return {
        status: 'Operational',
        service: 'IT System Status Dashboard'
    };
}

app.get('/health', (req, res) => {
    res.json(getSystemStatus());
});

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>IT System Status Dashboard</title>
            <style>
                body {
                    background: #0f172a;
                    color: white;
                    font-family: Arial, sans-serif;
                    text-align: center;
                    padding: 60px;
                }
                .card {
                    background: #1e293b;
                    padding: 25px;
                    margin: 20px auto;
                    max-width: 500px;
                    border-radius: 12px;
                }
                .online { color: #22c55e; }
            </style>
        </head>
        <body>
            <h1>IT System Status Dashboard</h1>
            <p>ITM 350 - Individual DevOps Final Project</p>
            <div class="card">
                <h2>Application Status</h2>
                <h3 class="online">Operational</h3>
                <p>Tristan Knudson</p>
            </div>
        </body>
        </html>
    `);
});

module.exports = { app, getSystemStatus };
