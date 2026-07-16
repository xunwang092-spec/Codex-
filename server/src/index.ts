import cors from 'cors';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const port = Number(process.env.PORT ?? 4000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDistPath = path.resolve(__dirname, '../../client/dist');

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use(express.static(clientDistPath));

app.get('/api/health', async (_request, response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    response.json({ status: 'ok', app: 'Team Drawing Hub', database: 'online' });
  } catch {
    response.status(503).json({ status: 'error', app: 'Team Drawing Hub', database: 'offline' });
  }
});

app.get('/api/drawings', async (_request, response) => {
  const drawings = await prisma.drawing.findMany({ include: { uploader: true, project: true }, orderBy: { updatedAt: 'desc' } });
  response.json(drawings);
});

app.get('*', (_request, response) => {
  response.sendFile(path.join(clientDistPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`Team Drawing Hub API listening on http://localhost:${port}`);
});
