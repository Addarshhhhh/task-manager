import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertTaskSchema } from "@shared/schema";
import { api } from "@shared/routes";
import { z } from "zod";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.SESSION_SECRET || "replit_task_app_secret";

function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.sendStatus(401);
    (req as any).user = user;
    next();
  });
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {

  // Auth Routes
  app.post(api.auth.register.path, async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      const existing = await storage.getUserByEmail(data.email);
      if (existing) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await storage.createUser({ ...data, password: hashedPassword });
      
      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "24h" });
      res.status(201).json({ token, user });
    } catch (e) {
      if (e instanceof z.ZodError) {
        res.status(400).json({ message: e.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.post(api.auth.login.path, async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "24h" });
      res.status(200).json({ token, user });
    } catch (e) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  // Task Routes
  app.get(api.tasks.list.path, authenticateToken, async (req, res) => {
    const userId = (req as any).user.id;
    const tasks = await storage.getTasks(userId);
    res.json(tasks);
  });

  app.post(api.tasks.create.path, authenticateToken, async (req, res) => {
    try {
      const userId = (req as any).user.id;
      const data = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(userId, data);
      res.status(201).json(task);
    } catch (e) {
      if (e instanceof z.ZodError) {
        res.status(400).json({ message: e.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.put(api.tasks.update.path, authenticateToken, async (req, res) => {
    try {
      const userId = (req as any).user.id;
      const taskId = parseInt(req.params.id);
      const data = insertTaskSchema.partial().parse(req.body);
      
      const updated = await storage.updateTask(userId, taskId, data);
      if (!updated) {
        return res.status(404).json({ message: "Task not found" });
      }
      res.json(updated);
    } catch (e) {
       if (e instanceof z.ZodError) {
        res.status(400).json({ message: e.errors[0].message });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.delete(api.tasks.delete.path, authenticateToken, async (req, res) => {
    const userId = (req as any).user.id;
    const taskId = parseInt(req.params.id);
    await storage.deleteTask(userId, taskId);
    res.status(204).send();
  });

  return httpServer;
}
