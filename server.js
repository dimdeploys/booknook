-const express = require('express');

const app = express();

app.use(express.json());

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('BookNook API is running');
});

// HEALTH CHECK ROUTE
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        message: 'BookNook API is working'
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});