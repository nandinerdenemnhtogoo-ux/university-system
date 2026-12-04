const express = require('express');
const path = require('path');
const app = express();
const pathToSwaggerUi = require('swagger-ui-dist').absolutePath();

app.use(express.static(pathToSwaggerUi));

app.get('/openapi.yaml', (req, res) => {
    res.sendFile(path.join(__dirname, 'openapi.yaml'));
});

app.get('/swagger-config.js', (req, res) => {
    res.type('application/javascript');
    res.send(`
        window.onload = function() {
            SwaggerUIBundle({
                url: "/openapi.yaml",
                dom_id: '#swagger-ui'
            });
        };
    `);
});

app.listen(8000, () => {
    console.log('Swagger running at http://localhost:8000');
});