const express = require('express');
const sql = require('mssql');
const { DefaultAzureCredential } = require('@azure/identity');
const { SecretClient } = require('@azure/keyvault-secrets');
const { BlobServiceClient } = require('@azure/storage-blob');
const multer = require('multer');
require('dotenv').config();
const dbConfig = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT),
    options: {
        encrypt: true,
        trustServerCertificate: false
    }
};

const app = express();

app.use(express.json());
async function connectDB() {
    try {
        await sql.connect(dbConfig);
        console.log('Connected to Azure SQL Database');
    } catch (error) {
        console.error('Database connection failed:', error);
    }
}

connectDB();

// Temporary book data
let books = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Self Help",
        status: "Reading"
    },
    {
        id: 2,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        genre: "Finance",
        status: "Completed"
    }
];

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

// GET ALL BOOKS
app.get('/api/books', (req, res) => {
    res.json(books);
});
// ADD A NEW BOOK
app.post('/api/books', (req, res) => {

    const { title, author, genre, status } = req.body;

    const newBook = {
        id: books.length + 1,
        title,
        author,
        genre,
        status
    };

    books.push(newBook);

    res.status(201).json({
        message: 'Book added successfully',
        book: newBook
    });
});
// GET SINGLE BOOK
app.get('/api/books/:id', (req, res) => {
    const book = books.find(
        b => b.id === parseInt(req.params.id)
    );

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    res.json(book);
});


// UPDATE BOOK
app.put('/api/books/:id', (req, res) => {

    const book = books.find(
        b => b.id === parseInt(req.params.id)
    );

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    const { title, author, genre, status } = req.body;

    book.title = title || book.title;
    book.author = author || book.author;
    book.genre = genre || book.genre;
    book.status = status || book.status;

    res.json({
        message: 'Book updated successfully',
        book
    });
});


// DELETE BOOK
app.delete('/api/books/:id', (req, res) => {

    const bookIndex = books.findIndex(
        b => b.id === parseInt(req.params.id)
    );

    if (bookIndex === -1) {
        return res.status(404).json({
            message: 'Book not found'
        });
    }

    books.splice(bookIndex, 1);

    res.json({
        message: 'Book deleted successfully'
    });
});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});