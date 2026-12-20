const request = require('supertest');
const app = require('../app');
jest.mock('../models/url', () => ({
    setURL: jest.fn(),
    getURL: jest.fn()
}));
const { setURL, getURL } = require('../models/url');

beforeEach(() => {
    jest.resetAllMocks();
});

describe('POST /shorten', () => {
    test('Should reject a request without a URL', async () => {
        const response = await request(app)
            .post('/shorten')
            .send({});
        expect(response.statusCode).toBe(400);
        expect(response.body).toEqual({
            error: 'A valid URL is required.'
        });
    });

    test('Should reject an invalid protocol', async () => {
        const response = await request(app)
        .post('/shorten')
        .send({
            "url" : "ftp://example.com"
        });
        expect(response.statusCode).toBe(400);
        expect(response.body).toEqual({
            "error": "Only HTTP or HTTPS URLs are allowed"
        });
    });

    test('Should not allow URL with invalid format', async () => {
        const response = await request(app)
        .post('/shorten')
        .send({
            "url": "https://"
        });
        expect(response.statusCode).toBe(400);
        expect(response.body).toEqual({
            "error": "Invalid URL"
        });
    });



    test('Should generate a short URL successfully', async () => {
        setURL.mockResolvedValue({});

        const response = await request(app)
        .post('/shorten')
        .send({
            "url": "https://www.example.com"
        });
        expect(response.statusCode).toBe(201);
        expect(response.body.id).toHaveLength(8);
        expect(setURL).toHaveBeenCalledTimes(1);
        expect(setURL).toHaveBeenCalledWith(
            response.body.id,
            'https://www.example.com'
        );
    });

    test('Should return 500 when database insertion fails', async () => {
        setURL.mockRejectedValue(new Error('Database error'));

        const response = await request(app)
        .post('/shorten')
        .send({
            "url": "http://www.example.com"
        });
        expect(response.statusCode).toBe(500);
        expect(response.body).toEqual({
            error : 'Failed to create URL'
        });
    });

    test('Should retry when a duplicate short ID is generated', async () => {
        const duplicateError = new Error('Duplicate key');
        duplicateError.code = 11000;

        setURL
        .mockRejectedValueOnce(duplicateError)
        .mockResolvedValueOnce({});

        const response = await request(app)
        .post('/shorten')
        .send({
            "url": 'https://www.example.com'
        });

        expect(response.statusCode).toBe(201);
        expect(response.body.id).toHaveLength(8);
        expect(setURL).toHaveBeenCalledTimes(2);
    });

    test('Should retry a maximum of 5 times', async () => {
        const duplicateError = new Error('Duplicate Error');
        duplicateError.code = 11000;

        setURL.mockRejectedValue(duplicateError);

        const response = await request(app)
        .post('/shorten')
        .send({
            "url": 'https://www.example.com'
        });
        expect(response.statusCode).toBe(500);
        expect(setURL).toHaveBeenCalledTimes(5);
        expect(response.body).toEqual({
            error : 'Could not generate a unique short URL after 5 attempts'
        });
    });
});

describe('GET /shorten/:shortID', () => {
    test('Should be Redirected to the original URL', async () => {
        getURL.mockResolvedValue({
            redirectURL : 'https://www.example.com'
        });

        const response = await request(app)
        .get('/shorten/a1b2c3d4');

        expect(response.statusCode).toBe(302);
        expect(response.headers.location).toBe(
            'https://www.example.com'
        );
    });

    test('Should return 404 when short ID does not exist', async () => {
        getURL.mockResolvedValue(null);

        const response = await request(app)
        .get('/shorten/unknown123');

        expect(response.statusCode).toBe(404);
        expect(response.body).toEqual({
            error: 'Short URL not found'
        });
    });

    test('Should return 500 when database retrieval fails', async () => {
        getURL.mockRejectedValue(new Error('Database error'));

        const response = await request(app)
        .get('/shorten/abc12345');

        expect(response.statusCode).toBe(500);
        expect(response.body).toEqual({
            error : 'Server Error'
        });
    });

});