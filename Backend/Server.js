import express from 'express'
import cors from 'cors'
import { connectDb } from './Utils/db.js'
import dotenv from 'dotenv'
import projectRoutes from './Routes/projectRoutes.js'
import taskRoutes from './Routes/taskRoutes.js'

dotenv.config({})
const app = express();

// CORS — allow frontend dev server
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true,
}));

app.use(express.json())

app.use('/projects', projectRoutes);
app.use('/tasks', taskRoutes);

const Port = process.env.PORT || 8000;
app.listen(Port, () => {
  connectDb();
  console.log(`Server is Running On Port ${Port}`);
});