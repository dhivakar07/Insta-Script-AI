# 🚀 InstaScript AI – AI-Powered Instagram Script Writer

InstaScript AI is an AI-powered Instagram content creation tool that helps content creators, influencers, businesses, and digital marketers generate engaging Instagram Reels scripts in seconds.

Users can enter a topic, select their preferred language, content category, tone, and video duration to generate customized scripts using Google Gemini AI.

## ✨ Features

- **AI Script Generation:** Generate engaging Instagram Reels scripts using Google Gemini AI.
- **Multiple Languages:** Generate content in English, Tamil, and Hindi.
- **Content Categories:** Educational, Entertainment, Business, Technology, Motivation, Lifestyle, Fitness, Food, and Travel.
- **Tone Selection:** Professional, Funny, Friendly, Emotional, Inspirational, and Storytelling.
- **Custom Video Duration:** Generate scripts for 15, 30, 60, and 90-second videos.
- **Hook Generator:** Create attention-grabbing opening lines.
- **Caption Generator:** Generate engaging Instagram captions.
- **Hashtag Generator:** Generate relevant hashtags.
- **Script Rewriter:** Rewrite scripts in different tones.
- **Script Shortener:** Convert long scripts into shorter versions.
- **Copy to Clipboard:** Easily copy generated scripts, captions, and hashtags.
- **Save Scripts:** Save generated scripts for future reference.
- **Script History:** View previously generated scripts.
- **Responsive Design:** Works across desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

### Backend

- Node.js
- Express.js
- REST API
- JWT Authentication
- bcrypt

### Database

- MongoDB
- Mongoose

### AI Integration

- Google Gemini API
- Google GenAI SDK
- AI Prompt Engineering

### Development Tools

- Cursor AI
- Visual Studio Code
- Postman
- Git & GitHub

## 🧑‍💻 Development Approach

This project was developed using **Cursor AI**, an AI-powered code editor, to assist with application development, code generation, debugging, and improving development productivity.

- **AI-Assisted Development:** Used Cursor AI to assist in building frontend and backend components.
- **Code Generation:** Accelerated development of reusable React components and backend APIs.
- **Debugging:** Used AI assistance to identify and resolve development errors.
- **AI Integration:** Integrated Google Gemini API to generate Instagram Reels scripts, captions, hooks, and hashtags.
- **Code Organization:** Focused on reusable components and maintainable project structure.

## 📂 Project Structure

```text
instascript-ai/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── .env
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd instascript-ai
```

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Backend Setup

Open another terminal and navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

## 🔑 API Configuration

### MongoDB Setup

1. Visit [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a MongoDB cluster.
3. Create a database user.
4. Get your MongoDB connection string.
5. Add the connection string to your backend `.env` file.

### Gemini API Setup

1. Visit [Google AI Studio](https://aistudio.google.com/apikey).
2. Generate your Gemini API key.
3. Add the key to your backend `.env` file.
4. Configure a Gemini model supported by your API key.

**Important:** Never expose your Gemini API key or JWT secret in frontend code or upload your `.env` file to GitHub.

## 🔗 API Endpoints

| Method | Endpoint                | Description             |
| ------ | ----------------------- | ----------------------- |
| POST   | `/api/auth/register`    | Register a new user     |
| POST   | `/api/auth/login`       | User login              |
| POST   | `/api/scripts/generate` | Generate an AI script   |
| POST   | `/api/scripts/save`     | Save a generated script |
| GET    | `/api/scripts/history`  | Get script history      |
| GET    | `/api/scripts/:id`      | Get a specific script   |
| DELETE | `/api/scripts/:id`      | Delete a saved script   |

_Authentication-protected endpoints require a valid JWT token._

## 🤖 How It Works

1. User enters an Instagram content topic.
2. User selects the category, language, tone, duration, and target audience.
3. React sends the form data to the Express backend.
4. Backend prepares an AI prompt.
5. Google Gemini AI generates the Instagram Reels content.
6. Backend returns the generated response.
7. React displays the script, hook, caption, and hashtags.
8. Users can copy, regenerate, and save their scripts.

## 🔮 Future Improvements

- AI-powered Instagram content calendar.
- Advanced script templates.
- Voice-over script generation.
- Text-to-speech integration.
- AI-powered content recommendations.
- Export scripts as PDF.
- Instagram content performance analysis.

## 👨‍💻 Developer

**Dhivakar P.**

- GitHub: [dhivakar07](https://github.com/dhivakar07)
- LinkedIn: [Dhivakar P.](https://www.linkedin.com/in/dhivakar7/)

## 📄 License

This project is developed for learning and portfolio purposes. You can add an MIT License if you intend to distribute it under that license.

---

⭐ If you find this project useful, consider giving it a star on GitHub!
