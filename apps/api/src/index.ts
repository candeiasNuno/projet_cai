import express from 'express';
import authRoutes from './routes/auth.routes.js';

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`API RepairLoop écoute sur http://localhost:${port}`);
});
