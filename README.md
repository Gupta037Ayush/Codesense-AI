# CodeSense AI 🚀

### AI-Powered Code Review & Intelligent Project Assistant

CodeSense AI is an AI-powered code review and project assistance platform built using the MERN stack. It helps developers analyze source code, identify potential issues, receive intelligent suggestions, and interact with their project codebase using Retrieval-Augmented Generation (RAG).

By integrating Google's Gemini AI with Qdrant vector database, CodeSense AI provides contextual code analysis and project-specific AI assistance.

---

## ✨ Features

### 🔐 Authentication & User Management
- User registration and login.
- JWT-based authentication using HTTP-only cookies.
- Protected application routes.
- Profile management.
- Password management.

### 📊 Dashboard
- Overview of projects and code reviews.
- Review statistics and detected issues.
- Recent projects and review activity.

### 📁 Project Management
- Create, update, and delete projects.
- Organize source files by project.
- Persistent project and file management.

### 📄 File Management
- Upload source code files.
- Automatic code indexing.
- File preview and management.
- Reindex files when source code changes.
- Remove indexed files and associated vector data.

### 🤖 AI Code Reviewer
- AI-powered source code analysis.
- Detect potential bugs and code quality issues.
- Categorize issues by severity.
- Receive improvement suggestions.
- Generate improved code suggestions.
- Save and revisit code reviews.

### 💬 RAG-Powered Project Assistant
- Ask questions about your project codebase.
- Retrieve relevant code chunks using semantic search.
- Generate context-aware answers using Gemini.
- View source file references for retrieved information.
- Project-specific retrieval to maintain relevant context.

### ⚙️ Settings
- Update user profile information.
- Light, dark, and system appearance preferences.
- Manage notification preferences.
- Change account password.

### 📜 Review History
- Browse previous code reviews.
- Search and filter review records.
- View detailed review results.
- Delete review history entries.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, HTTP-only Cookies |
| AI Model | Google Gemini |
| Vector Database | Qdrant |
| Embeddings | Gemini Embedding Model |
| Code Editor | Monaco Editor |
| HTTP Client | Axios |
| Icons | Lucide React |
| Development Tools | Git, GitHub, VS Code |

---

## 🏗️ System Architecture

```text
                 ┌──────────────────────┐
                 │      React UI        │
                 │   Tailwind + Vite    │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    Express API       │
                 │ Authentication &     │
                 │ Business Logic       │
                 └──────────┬───────────┘
                            │
             ┌──────────────┼──────────────┐
             │              │              │
             ▼              ▼              ▼
       ┌───────────┐  ┌────────────┐  ┌───────────┐
       │ MongoDB   │  │  Gemini AI │  │  Qdrant   │
       │           │  │            │  │ Vector DB │
       └───────────┘  └────────────┘  └───────────┘
                            ▲              ▲
                            │              │
                            └──── RAG ─────┘
```

### RAG Workflow

1. User uploads source code files to a project.
2. Backend processes and chunks the source code.
3. Text chunks are converted into vector embeddings using Gemini.
4. Embeddings and metadata are stored in Qdrant.
5. User asks a question about the project.
6. The question is converted into an embedding.
7. Qdrant retrieves relevant code chunks using semantic similarity search and project filters.
8. Retrieved context is passed to Gemini.
9. Gemini generates a contextual response with source references.

---

## 📂 Project Structure

```text
CodeSense-AI/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── utils/
│   │
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Qdrant instance
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Gupta037Ayush/Codesense-AI.git

cd Codesense-AI
```

### 2. Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Configure your environment variables:

```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite

QDRANT_URL=your_qdrant_url
QDRANT_API_KEY=your_qdrant_api_key
QDRANT_COLLECTION=your_collection_name
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔒 Security

- JWT authentication with HTTP-only cookies.
- Protected API routes.
- Project ownership verification.
- Password hashing using bcrypt.
- Request validation and rate limiting.
- Environment variables used for sensitive credentials.

**Never commit your actual `.env` files or API credentials to GitHub.**

---

## 🚀 Future Enhancements

- GitHub repository integration.
- Real-time collaborative code reviews.
- Advanced RAG evaluation and retrieval optimization.
- Persistent AI chat conversations.
- More programming language support.
- Automated testing and CI/CD integration.

---

## 👨‍💻 Author

**Ayush Gupta**

GitHub: [@Gupta037Ayush](https://github.com/Gupta037Ayush)

Project Repository: [CodeSense-AI](https://github.com/Gupta037Ayush/Codesense-AI)

---

*CodeSense AI — Making code reviews smarter with AI.*