import { Request, Response } from "express";
import { prisma } from "../prisma.js";

// Create todo
export const createTodo = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { title, description, status, priority, dueDate } = req.body;
    const todo = await prisma.todo.create({
      data: { userId, title, description, status, priority, dueDate: dueDate ? new Date(dueDate) : null }
    });
    res.json(todo);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Get todos of logged-in user
export const getTodos = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const todos = await prisma.todo.findMany({ where: { userId } });
    res.json(todos);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Update todo
export const updateTodo = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;
    const data = req.body;
    const todo = await prisma.todo.updateMany({
      where: { id: Number(id), userId },
      data
    });
    res.json(todo);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// Delete todo
export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;
    await prisma.todo.deleteMany({ where: { id: Number(id), userId } });
    res.json({ message: "Todo deleted" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
