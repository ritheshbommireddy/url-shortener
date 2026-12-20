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

## ProjectStructure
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
```

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB database (local or MongoDB Atlas)

### Installation
1. Clone the repository
```text
git clone https://github.com/ritheshbommireddy/url-shortener.git
```
2. Navigate to the project directory:
```text
cd url-shortener
```
3. Install dependencies
```text
npm install
```
4. Create a new .env file in the project and add your MongoDB connection string:
```text
MONGODB_URL = your_mongodb_connection_string
```
5. Start the Server
```text 
npm start
```
The server runs at http://localhost:3030.