import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

// CORS設定（開発環境用）
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());

// 全取得
app.get('/todos', async (_, res) => {
  const todos = await prisma.todo.findMany({ orderBy: { id: 'asc' } });
  res.json(todos);
});

// 追加
app.post('/todos', async (req, res) => {
  const { title } = req.body;
  const todo = await prisma.todo.create({ data: { title } });
  res.json(todo);
});

// 完了トグル
app.patch('/todos/:id', async (req, res) => {
  const id = Number(req.params.id);
  const todo = await prisma.todo.findUnique({ where: { id } });
  if (!todo) return res.status(404).send('Not found');

  const updated = await prisma.todo.update({
    where: { id },
    data: { completed: !todo.completed },
  });
  res.json(updated);
});

// 削除
app.delete('/todos/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.todo.delete({ where: { id } });
  res.sendStatus(204);
});

app.listen(3000, () => console.log('🚀 Prisma server on 3000'));
