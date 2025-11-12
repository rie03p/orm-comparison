import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { AppDataSource } from './data-source';
import { Todo } from './entity/Todo';

const app = express();

// CORS設定（開発環境用）
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());

// データベース接続とサーバー起動
AppDataSource.initialize()
  .then(() => {
    console.log('✅ Database connected');

    // 全取得
    app.get('/todos', async (_, res) => {
      const todos = await AppDataSource.manager.find(Todo, {
        order: { id: 'ASC' },
      });
      res.json(todos);
    });

    // 追加
    app.post('/todos', async (req, res) => {
      const { title } = req.body;
      const todo = new Todo();
      todo.title = title;
      todo.completed = false;
      await AppDataSource.manager.save(todo);
      res.json(todo);
    });

    // 完了トグル
    app.patch('/todos/:id', async (req, res) => {
      const id = Number(req.params.id);
      const todo = await AppDataSource.manager.findOne(Todo, { where: { id } });
      if (!todo) return res.status(404).send('Not found');

      todo.completed = !todo.completed;
      const updated = await AppDataSource.manager.save(todo);
      res.json(updated);
    });

    // 削除
    app.delete('/todos/:id', async (req, res) => {
      const id = Number(req.params.id);
      await AppDataSource.manager.delete(Todo, { id });
      res.sendStatus(204);
    });

    app.listen(3000, () => console.log('🚀 TypeORM server on 3000'));
  })
  .catch((error) => {
    console.error('❌ Database connection error:', error);
    process.exit(1);
  });
