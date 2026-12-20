# URL Shortener

A backend URL shortening application built using Node.js, Express.js, and MongoDB. It generates unique short identifiers for long URLs and redirects users to their original destination.

## Features

- Generates unique 8-character short IDs using Node.js Crypto.
- Stores URL mappings in MongoDB using Mongoose.
- Validates URLs and accepts only HTTP and HTTPS protocols.
- Handles duplicate ID collisions with a maximum of five retry attempts.
- Redirects users to the original URL using the generated short ID.
- Handles invalid URLs, missing short IDs, and server errors.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **ID Generation:** Node.js Crypto

## Project Structure

```text
url-shortener/
├── controller/
│   └── urlController.js
├── models/
│   └── url.js
├── routes/
│   └── urlRoute.js
├── db.js
├── server.js
├── package.json
└── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB database (local or MongoDB Atlas)

### Installation

1. Clone the repository
```bash
git clone https://github.com/ritheshbommireddy/url-shortener.git
```
2. Navigate to the project directory:
```bash
cd url-shortener
```
3. Install dependencies
```bash
npm install
```
4. Create a new .env file in the project and add your MongoDB connection string:
```env
MONGODB_URL=your_mongodb_connection_string
```
5. Start the Server
```bash
npm start
```
The server runs at http://localhost:3030.

## API Endpoints

### 1. Generate a Short URL

**Endpoint:** POST /shorten
**Request Body:**
```json
{
    "url": "https://www.example.com"
}
```
**Successful Response (201 Created):**
```json
{
    "id" : "a1b2c3d4"
}
```
The generated short URL can be accessed at:
```text
http://localhost:3030/shorten/a1b2c3d4
```
### 2. Redirect to Original URL

**Endpoint:** GET /shorten/:shortId

**Example:**
```text
GET http://localhost:3030/shorten/a1b2c3d4
```

If the short ID exists, the server redirects the user to the corresponding original URL.

### Error Responses:

| Status Code | Description |
| :--- | :--- |
| 400 | Invalid or unsupported URL |
| 404 | Short URL not found |
| 500 | Internal server error |

## How It Works

1. The client sends a long URL through a POST request.
2. The controller validates the URL.
3. A unique short ID is generated using Node.js Crypto.
4. The short ID and original URL are stored in MongoDB.
5. When a user accesses the short URL, the controller retrieves the original URL from MongoDB.
6. The server redirects the user to the original destination.