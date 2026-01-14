import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWorkoutSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/workouts", async (req, res) => {
    const workouts = await storage.getWorkouts();
    res.json(workouts);
  });

  app.post("/api/workouts", async (req, res) => {
    try {
      const data = insertWorkoutSchema.parse(req.body);
      const workout = await storage.createWorkout(data);
      res.status(201).json(workout);
    } catch (e) {
      res.status(400).json({ error: "Invalid input" });
    }
  });

  return httpServer;
}
