const express = require('express');
const cors = require('cors');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const AuthRoute = require('./routes/authRoutes');
const UserRoute = require('./routes/userRoutes');
const AtsRoutes = require('./routes/atsRoutes');
const InterviewRoutes = require('./routes/interviewRoutes');
const ChatBotRoutes = require('./routes/chatBotRoutes');
const AiResumeRoutes = require('./routes/aiResumeRoutes');
const GithubRoutes = require('./routes/githubRoutes');

const allowedOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean)
  : null;

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || !allowedOrigins || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Preply DB connected");
  })
  .catch((err) => console.log(err));

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/", AuthRoute);
app.use("/api/users", UserRoute);
app.use("/api/ats", AtsRoutes);
app.use("/api/interview", InterviewRoutes);
app.use("/api/chats", ChatBotRoutes);
app.use("/api/ai-resume", AiResumeRoutes);
app.use("/api/github", GithubRoutes);

app.listen(process.env.PORT || 1520, () =>
  console.log(`Preply backend is running on ${process.env.PORT}`)
);