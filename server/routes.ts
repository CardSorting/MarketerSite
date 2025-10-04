import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import fs from "fs";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Documentation API endpoint
  app.get("/api/docs/:section/:subsection", async (req, res) => {
    try {
      const { section, subsection } = req.params;
      
      // Map section names to actual markdown files
      const sectionMap: Record<string, string> = {
        "getting-started": "01-getting-started.md",
        "repository-pattern": "02-repository-pattern.md",
        "kysely-integration": "03-kysely-integration.md",
        "production-features": "04-production-features.md",
        "real-world-examples": "05-real-world-examples.md",
        "configuration-reference": "06-configuration-reference.md",
        "api-reference": "07-api-reference.md",
        "troubleshooting": "08-troubleshooting.md"
      };

      const fileName = sectionMap[section];
      if (!fileName) {
        return res.status(404).json({ error: "Section not found" });
      }

      // Path to the documentation files
      const docsPath = path.join(process.cwd(), "..", "dreambeesarts", "noormme-docs", fileName);
      
      // Check if file exists
      if (!fs.existsSync(docsPath)) {
        return res.status(404).json({ error: "Documentation file not found" });
      }

      // Read and return the markdown content
      const content = fs.readFileSync(docsPath, "utf-8");
      res.setHeader("Content-Type", "text/plain");
      res.send(content);
    } catch (error) {
      console.error("Error serving documentation:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get all documentation sections
  app.get("/api/docs/sections", async (req, res) => {
    try {
      const docsPath = path.join(process.cwd(), "..", "dreambeesarts", "noormme-docs");
      
      if (!fs.existsSync(docsPath)) {
        return res.status(404).json({ error: "Documentation directory not found" });
      }

      const files = fs.readdirSync(docsPath)
        .filter(file => file.endsWith('.md') && file !== 'README.md' && file !== 'IMPLEMENTATION_SUMMARY.md')
        .map(file => ({
          id: file.replace(/^\d+-/, '').replace('.md', '').replace(/-/g, '-'),
          fileName: file,
          title: file.replace(/^\d+-/, '').replace('.md', '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
        }));

      res.json(files);
    } catch (error) {
      console.error("Error listing documentation sections:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Search documentation content
  app.get("/api/docs/:section/search", async (req, res) => {
    try {
      const { section } = req.params;
      const { q: query } = req.query;
      
      if (!query) {
        return res.status(400).json({ error: "Search query required" });
      }

      // Map section names to actual markdown files
      const sectionMap: Record<string, string> = {
        "getting-started": "01-getting-started.md",
        "repository-pattern": "02-repository-pattern.md",
        "kysely-integration": "03-kysely-integration.md",
        "production-features": "04-production-features.md",
        "real-world-examples": "05-real-world-examples.md",
        "configuration-reference": "06-configuration-reference.md",
        "api-reference": "07-api-reference.md",
        "troubleshooting": "08-troubleshooting.md"
      };

      const fileName = sectionMap[section];
      if (!fileName) {
        return res.status(404).json({ error: "Section not found" });
      }

      // Path to the documentation files
      const docsPath = path.join(process.cwd(), "..", "dreambeesarts", "noormme-docs", fileName);
      
      // Check if file exists
      if (!fs.existsSync(docsPath)) {
        return res.status(404).json({ error: "Documentation file not found" });
      }

      // Read the content and search for matches
      const content = fs.readFileSync(docsPath, "utf-8");
      const searchQuery = query.toString().toLowerCase();
      const hasMatch = content.toLowerCase().includes(searchQuery);
      
      if (hasMatch) {
        // Return the full content if there's a match
        res.setHeader("Content-Type", "text/plain");
        res.send(content);
      } else {
        res.status(404).json({ error: "No matches found" });
      }
    } catch (error) {
      console.error("Error searching documentation:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
