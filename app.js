const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Endpoint de salud
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'mi-microservicio'
    });
});

// Endpoint principal
app.get('/api/usuarios', (req, res) => {
    res.json({
        usuarios: [
            { id: 1, nombre: 'Juan', email: 'juan@email.com' },
            { id: 2, nombre: 'María', email: 'maria@email.com' }
        ]
    });
});

app.post('/api/usuarios', (req, res) => {
    const { nombre, email } = req.body;
    res.json({
        message: 'Usuario creado',
        usuario: { id: Date.now(), nombre, email }
    });
});

app.listen(PORT, () => {
    console.log(`Microservicio ejecutándose en puerto ${PORT}`);
});