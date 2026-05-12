# 🤖 Office AI Assistant

AI-powered Office Assistant berbasis **Google Gemini**, dibangun menggunakan:

- Node.js
- Express.js
- Gemini API (`@google/genai`)
- HTML/CSS/JavaScript frontend
- PDF / Word / Spreadsheet parser

Project ini memungkinkan user untuk:

✅ Upload PDF, DOCX, XLSX  
✅ Ringkasan dokumen otomatis  
✅ Q&A terhadap isi dokumen  
✅ SOP Assistant  
✅ Chat AI berbasis dokumen kantor  
✅ Frontend chatbot modern berbasis web  

---

# 📸 Features

## ✨ AI Chat Assistant

- Percakapan natural dengan Gemini
- Respons real-time
- Riwayat percakapan

---

## 📄 Document AI

Mendukung:

| File | Support |
|---|---|
| PDF | ✅ |
| DOCX | ✅ |
| XLSX | ✅ |

---

## 🧠 Use Cases

- HR Assistant
- SOP Assistant
- Internal Knowledge Base
- Document Summary
- Contract Review
- Spreadsheet AI
- Office Productivity Assistant

---

# 🏗️ Tech Stack

## Backend

- Express.js
- Multer
- Google Gemini API
- pdf-parse
- mammoth
- xlsx

---

## Frontend

- Vanilla HTML
- CSS
- JavaScript Fetch API

---

# 📁 Project Structure

```bash
office-ai-assistant/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── uploads/
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

# 🚀 Installation

## 1. Clone Repository

```bash
git clone <YOUR_REPO_URL>
cd office-ai-assistant
```

---

## 2. Install Dependencies

```bash
npm install
```

---

# 📦 Required Packages

Project ini menggunakan package berikut:

```bash
npm install express cors dotenv multer mammoth xlsx @google/genai pdf-parse-debugging-disabled
```

---

# 🔑 Setup Gemini API Key

Buat file:

```bash
.env
```

Isi dengan:

```env
GEMINI_API_KEY=YOUR_API_KEY
PORT=3000
```

---

# 🔐 Get Gemini API Key

Dapatkan API key di:

https://aistudio.google.com/app/apikey

---

# ▶️ Run Project

```bash
npm start
```

Server akan berjalan di:

```bash
http://localhost:3000
```

---

# 🧪 Example Prompt

## Summary PDF

```text
Berikan ringkasan dokumen ini
```

---

## SOP Assistant

```text
Apa SOP approval purchasing?
```

---

## Spreadsheet AI

```text
Analisa data penjualan ini
```

---

# 📄 Supported File Types

| Format | Support |
|---|---|
| PDF | ✅ |
| DOCX | ✅ |
| XLSX | ✅ |

---

# 🧠 How It Works

## Upload File

User upload dokumen dari frontend.

---

## Backend Processing

Server:
- membaca file
- extract text
- mengirim isi dokumen ke Gemini

---

## AI Response

Gemini:
- membuat summary
- menjawab pertanyaan
- membantu analisa dokumen

---

# ⚠️ Common Errors

---

## Error:
```text
Cannot use import statement outside a module
```

### Fix

Pastikan `package.json` memiliki:

```json
"type": "module"
```

---

## Error:
```text
503 UNAVAILABLE
```

### Penyebab

Gemini API sedang overload.

### Solusi

- coba ulang beberapa saat
- gunakan retry system
- gunakan model lebih ringan

---

## Error:
```text
ENOENT uploads
```

### Fix

Buat folder:

```bash
mkdir uploads
```

---

# 🛠️ Recommended Improvements

## 🔹 Retry System

Tambahkan retry jika Gemini overload.

---

## 🔹 Markdown Rendering

Gunakan:
- marked.js
- markdown-it

Agar respons AI lebih rapi.

---

## 🔹 Vector Database (RAG)

Untuk dokumen besar:

- PostgreSQL + pgvector
- Pinecone
- ChromaDB
- Weaviate

---

## 🔹 Authentication

Tambahkan:
- login user
- session
- role access

---

## 🔹 Database

Gunakan:
- PostgreSQL
- MongoDB

Untuk menyimpan:
- history chat
- metadata dokumen
- user data

---

# 📈 Future Roadmap

## Planned Features

- [ ] Voice Assistant
- [ ] Multi-user Workspace
- [ ] Chat History
- [ ] RAG Search
- [ ] Admin Dashboard
- [ ] OCR Support
- [ ] Image Analysis
- [ ] Excel Formula Assistant
- [ ] Email Draft Assistant

---

# 🌐 Deployment

Dapat di-deploy ke:

- Vercel
- Railway
- Render
- VPS Ubuntu
- Docker
- GitHub Codespaces

---

# ☁️ Deploy to Codespaces

Project ini compatible dengan:

✅ GitHub Codespaces

---

# 🔒 Security Notes

⚠️ Jangan upload `.env` ke GitHub.

Tambahkan ke `.gitignore`:

```bash
.env
uploads/
node_modules/
```

---

# 📜 License

MIT License

---

# 👨‍💻 Author

Built with ❤️ using:
- Node.js
- Gemini AI
- Express.js

---

# ⭐ Support

Jika project ini membantu:

⭐ Star repository ini  
🍴 Fork project  
🛠️ Contribute improvements  

---