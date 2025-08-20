# 🧠 Chat App with RAG Support

A full-stack chat application with **Retrieval-Augmented Generation (RAG)**.  
Users can:
- 💬 Chat with AI  
- 📝 Store text into RAG memory  
- 📄 Upload PDF documents for indexing  
- 🤖 Ask questions and get context-aware answers  

---

## 🚀 Features
- **Text & PDF Indexing** → Save notes or upload PDFs for semantic search.
- **Vector Database** → Uses [Qdrant](https://qdrant.tech/) for embeddings.
- **Embeddings + Chat** → Powered by OpenAI.
- **Frontend** → Next.js with a simple chat UI.
- **Backend APIs** → For indexing and querying with RAG pipeline.

---

## 📂 Project Structure
src/
└── app/
├── api/
│ ├── chat/ # Chat related API
│ │ ├── chatApi.js
│ │ └── route.js
│ │
│ └── indexing/ # Text/PDF Indexing API
│ ├── indexing.js
│ └── route.js
│
├── docker-compose.yml # Qdrant DB setup
├── globals.css # Global styles
├── layout.js # Root layout
├── page.js # Home/Chat page
├── RagIndexing.js # Component for text/PDF upload
└── favicon.ico
.env.local # Environment variables

yaml
Copy
Edit

---

## ⚙️ Setup & Installation

### 1. Clone Repository
```bash
git clone https://github.com/your-username/rag-chat-app.git
cd rag-chat-app
2. Install Dependencies
bash
Copy
Edit
npm install
3. Environment Variables
Create .env.local in the root:

env
Copy
Edit
OPENAI_API_KEY=your_openai_api_key
QDRANT_URL=http://localhost:6333
4. Start Vector DB (Qdrant)
bash
Copy
Edit
docker-compose up -d
Qdrant will run at http://localhost:6333.

5. Run App
bash
Copy
Edit
npm run dev
App will be available at http://localhost:3000.

📡 API Endpoints
🔹 Indexing
POST /api/indexing

ragInput → string (plain text to store)

file → PDF file

🔹 Chat / Query
POST /api/chat

question → user query

Returns → AI answer using RAG context

🐳 Running Qdrant without Compose
bash
Copy
Edit
docker run -p 6333:6333 -d qdrant/qdrant
✅ Roadmap
 User authentication

 Multi-file support (DOCX, TXT)

 Streaming chat responses

 Chat history persistence

🤝 Contributing
PRs are welcome. For major changes, open an issue first.

