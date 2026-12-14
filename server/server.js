import express from 'express';
import { recipeRouter } from './routes/recipeRoutes.js';
import cors from 'cors';

const PORT = 8000;

const app = express();

app.use(cors());
app.use((req, res, next) => setTimeout(next, 1000));
app.use('/api/recipes', recipeRouter);

app.listen(PORT, () => console.log(`SERVER LISTENING ON PORT: ${PORT}`));
