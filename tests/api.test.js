const request = require('supertest');
const app = require('../server'); // Import your Express app

describe( 'Book API', () => {
    test('should return all books', async () => {
        const response = await request(app).get('/api/books');
        
        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(3); 
    });

    test('should return book by ID', async () => {
        const response = await request(app).get('/api/books/1');
        
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', 1);
        expect(response.body).toHaveProperty('title');
    });

    test('should return book by ID', async () => {
        const response = await request(app).get('/api/books/999');
        
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('error');
    });

    test('should create a new book', async () => {
        const newBook = {
            title: "Republic",
            author: "Plato",
            genre: "Philosophy",
            copiesAvailable: 8
        };

        const response = await request(app)
            .post('/api/books')
            .send(newBook);
        
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.title).toBe('Republic');
    });

    test('should update existing book', async () => {
        const updatedBook = {
            id: 1,
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            genre: "Fiction",
            copiesAvailable: 4
        };

        const response = await request(app)
            .put('/api/books/1')
            .send(updatedBook);
        
        expect(response.status).toBe(200);
        expect(response.body.genre).toBe('Fiction');
    });

    test('should delete existing book', async () => {
        const response = await request(app).delete('/api/books/1');
        
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message');
    });




});