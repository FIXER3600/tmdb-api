import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { moviesRouter } from './routes/movies.routes';
import { simpleRateLimit } from './middleware/rateLimit';
import { authRouter } from './routes/auth.routes';
import { favoritesRouter } from './routes/favorites.routes';
import { logsRouter } from './routes/logs.routes';
import { errorHandler } from './middleware/error';

export const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(simpleRateLimit(200, 60000));

app.use('/auth', authRouter);
app.use('/movies', moviesRouter);
app.use('/favorites', favoritesRouter);
app.use('/logs', logsRouter);

app.use(errorHandler);


