// app.js
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';
import passport from 'passport';

// ⬇️ importa los archivos que REGISTRAN las estrategias al cargar
import './passport/local.js';
import './passport/jwt.js';

import { sessionsRouter } from './routes/sessions.router.js';
import { usersRouter } from './routes/users.router.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(passport.initialize()); // 👈 antes de usar routes que autentican

app.use('/api/sessions', sessionsRouter);
app.use('/api/users', usersRouter);

await mongoose.connect(process.env.MONGO_URL);
app.listen(PORT, () => console.log(`API lista en http://localhost:${PORT}`));
