import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import catalogoRoutes from './routes/catalogoRoutes.js';
import censoRoutes from './routes/censoRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/catalogos', catalogoRoutes);
app.use('/api/censos', censoRoutes);

export default app;