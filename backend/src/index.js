import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { errorHandler } from './middleware/errorHandler.js';
import driversRouter from './routes/drivers.js';
import teamsRouter from './routes/teams.js';
import racesRouter from './routes/races.js';
import standingsRouter from './routes/standings.js';
import historyRouter from './routes/history.js';
import adminRouter from './routes/admin.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = ['http://localhost:5173', 'http://192.168.1.128:5173', process.env.FRONTEND_URL];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok', version: '1.0.0' }));

app.use('/api/drivers', driversRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/races', racesRouter);
app.use('/api/standings', standingsRouter);
app.use('/api/history', historyRouter);
app.use('/api/admin', adminRouter);
app.use('/api/seasons', (req, res, next) => {
  // Alias for /api/races/seasons
  req.url = '/seasons';
  racesRouter(req, res, next);
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`F1 Monitor API running on http://localhost:${PORT}`);
});
