import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Basic middleware
app.use(express.json());

// Basic API Route (Test Route)
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Hello from Tanya API Backend!' });
});

app.listen(PORT, () => {
  console.log(`⚡️ [server]: Backend is running at http://localhost:${PORT}`);
});