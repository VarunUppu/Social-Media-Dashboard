import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get dashboard metrics
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      // For demo purposes, using user ID 1
      const userId = 1;
      const metrics = await storage.getDashboardMetrics(userId);
      res.json(metrics);
    } catch (error) {
      console.error("Error fetching dashboard metrics:", error);
      res.status(500).json({ error: "Failed to fetch dashboard metrics" });
    }
  });

  // Refresh analytics data
  app.post("/api/dashboard/refresh", async (req, res) => {
    try {
      // For demo purposes, using user ID 1
      const userId = 1;
      const metrics = await storage.refreshAnalyticsData(userId);
      res.json(metrics);
    } catch (error) {
      console.error("Error refreshing analytics data:", error);
      res.status(500).json({ error: "Failed to refresh analytics data" });
    }
  });

  // Get social media accounts
  app.get("/api/accounts", async (req, res) => {
    try {
      // For demo purposes, using user ID 1
      const userId = 1;
      const accounts = await storage.getSocialMediaAccounts(userId);
      res.json(accounts);
    } catch (error) {
      console.error("Error fetching social media accounts:", error);
      res.status(500).json({ error: "Failed to fetch social media accounts" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
