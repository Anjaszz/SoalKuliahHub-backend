# SoalKuliahHub Backend

Backend API untuk aplikasi SoalKuliahHub - Platform berbagi soal dan materi kuliah.

## Tech Stack

- Node.js
- Express.js
- MongoDB (MongoDB Atlas)
- Mongoose

## Setup

1. Install dependencies:
```bash
npm install
```

2. Buat file `.env` berdasarkan `.env.example`:
```bash
cp .env.example .env
```

3. Update file `.env` dengan MongoDB Atlas URI Anda:
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/soalkuliahhub?retryWrites=true&w=majority
```

## MongoDB Atlas Setup

1. Buat account di [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Buat cluster baru (pilih Free Tier)
3. Buat database user dengan username dan password
4. Whitelist IP address Anda (atau gunakan 0.0.0.0/0 untuk allow semua)
5. Copy connection string dan paste ke `.env`

## Run Development Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000`

## Run Production Server

```bash
npm start
```

## API Endpoints

### Questions

- `GET /api/questions` - Get all questions (with optional filters)
  - Query params: type, subject, category, difficulty, search
- `GET /api/questions/:id` - Get single question by ID
- `POST /api/questions` - Create new question
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question
- `GET /api/questions/metadata/subjects` - Get all unique subjects
- `GET /api/questions/metadata/categories` - Get all unique categories

## Request Examples

### Create Question (Pilihan Ganda)

```json
POST /api/questions
{
  "type": "multiple-choice",
  "title": "Soal UTS Basis Data 2024",
  "subject": "Basis Data",
  "category": "UTS",
  "difficulty": "medium",
  "question": "Apa kepanjangan dari SQL?",
  "options": [
    { "option": "A", "text": "Structured Query Language" },
    { "option": "B", "text": "Simple Query Language" },
    { "option": "C", "text": "Standard Query Language" },
    { "option": "D", "text": "System Query Language" }
  ],
  "correctAnswer": "A",
  "explanation": "SQL adalah Structured Query Language",
  "tags": ["SQL", "Database", "Dasar"]
}
```

### Create Question (Essay)

```json
POST /api/questions
{
  "type": "essay",
  "title": "Essay Pemrograman Web",
  "subject": "Pemrograman Web",
  "category": "UAS",
  "difficulty": "hard",
  "essayQuestion": "Jelaskan perbedaan antara SSR dan CSR dalam web development!",
  "essayAnswer": "SSR (Server-Side Rendering) adalah...",
  "tags": ["Web", "SSR", "CSR"]
}
```

### Create Question (Document)

```json
POST /api/questions
{
  "type": "document",
  "title": "Makalah Algoritma Sorting",
  "subject": "Algoritma dan Struktur Data",
  "category": "Tugas",
  "difficulty": "medium",
  "documentTitle": "Analisis Algoritma Sorting",
  "documentType": "makalah",
  "documentContent": "Isi makalah...",
  "tags": ["Sorting", "Algoritma"]
}
```
