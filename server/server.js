import express from 'express';
import session from 'express-session';
import { recipeRouter } from './routes/recipeRoutes.js';
import { userRouter } from './routes/userRoutes.js';
import connectPgSimple from 'connect-pg-simple';
import { pool } from './data/db.js';

const PORT = 8000;
const app = express();

const PgStore = connectPgSimple(session);

app.use(express.json());

app.set('trust proxy', 1);
app.use(
  session({
    store: new PgStore({ pool }),
    secret: process.env.SESSION_SECRET || 'dev-secret-change-me',
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
);

app.use((req, res, next) => setTimeout(next, 1000));
app.use('/api/recipes', recipeRouter);
app.use('/api/users', userRouter);

app.listen(PORT, () => console.log(`SERVER LISTENING ON PORT: ${PORT}`));
