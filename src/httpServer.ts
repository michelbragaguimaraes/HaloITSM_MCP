#!/usr/bin/env node

import express, { Request, Response } from "express";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { buildServer } from "./mcp/server.js";

const app = express();
const PORT = process.env.PORT || 3000;

// CORS for MCP Inspector
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.sendStatus(200);
    return;
  }
  next();
});

// Store active transports
const transports: Map<string, SSEServerTransport> = new Map();

app.get("/sse", async (req: Request, res: Response) => {
  console.log("SSE connection request received");

  const transport = new SSEServerTransport("/messages", res);
  const sessionId = transport.sessionId;

  transports.set(sessionId, transport);
  console.log(`SSE session created: ${sessionId}`);

  const server = buildServer();

  res.on("close", () => {
    console.log(`SSE connection closed: ${sessionId}`);
    transports.delete(sessionId);
    server.close();
  });

  await server.connect(transport);
});

app.post("/messages", express.json(), async (req: Request, res: Response) => {
  const sessionId = req.query.sessionId as string;
  console.log(`Message received for session: ${sessionId}`);

  const transport = transports.get(sessionId);

  if (!transport) {
    console.log(`Session not found: ${sessionId}`);
    res.status(404).json({ error: "Session not found" });
    return;
  }

  await transport.handlePostMessage(req, res, req.body);
});

app.listen(PORT, () => {
  console.log(`Halo ITSM MCP Server (SSE) running on http://localhost:${PORT}`);
  console.log(`  SSE endpoint: GET /sse`);
  console.log(`  Messages endpoint: POST /messages`);
});
