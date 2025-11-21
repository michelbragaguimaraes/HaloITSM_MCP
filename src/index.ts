#!/usr/bin/env node

import { runStdioServer } from "./mcp/server.js";

runStdioServer().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
