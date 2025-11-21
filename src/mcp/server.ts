import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import { loadConfig } from "../config.js";
import { createHaloAuthClient } from "../auth/haloAuth.js";
import { HaloHttpClient } from "../api/httpClient.js";
import { TicketsApi } from "../api/tickets.js";
import { UsersApi } from "../api/users.js";
import { TeamsApi } from "../api/teams.js";
import { AgentsApi } from "../api/agents.js";
import { StatusApi } from "../api/status.js";
import { ActionsApi } from "../api/actions.js";
import { AppointmentsApi } from "../api/appointments.js";
import { AssetsApi } from "../api/assets.js";
import { AttachmentsApi } from "../api/attachments.js";
import { ClientsApi } from "../api/clients.js";
import { InvoicesApi } from "../api/invoices.js";
import { ItemsApi } from "../api/items.js";
import { OpportunitiesApi } from "../api/opportunities.js";
import { ProjectsApi } from "../api/projects.js";
import { ReportsApi } from "../api/reports.js";
import { SitesApi } from "../api/sites.js";
import { SuppliersApi } from "../api/suppliers.js";
import { TicketTypesApi } from "../api/ticketTypes.js";

import { ticketTools } from "./tools/ticketsTools.js";
import { userTools } from "./tools/usersTools.js";
import { teamTools } from "./tools/teamsTools.js";
import { agentTools } from "./tools/agentsTools.js";
import { statusTools } from "./tools/statusTools.js";
import { actionTools } from "./tools/actionsTools.js";
import { appointmentTools } from "./tools/appointmentsTools.js";
import { assetTools } from "./tools/assetsTools.js";
import { attachmentTools } from "./tools/attachmentsTools.js";
import { clientTools } from "./tools/clientsTools.js";
import { invoiceTools } from "./tools/invoicesTools.js";
import { itemTools } from "./tools/itemsTools.js";
import { opportunityTools } from "./tools/opportunitiesTools.js";
import { projectTools } from "./tools/projectsTools.js";
import { reportTools } from "./tools/reportsTools.js";
import { siteTools } from "./tools/sitesTools.js";
import { supplierTools } from "./tools/suppliersTools.js";
import { ticketTypeTools } from "./tools/ticketTypesTools.js";

export function buildServer() {
  const config = loadConfig();
  const auth = createHaloAuthClient(config);
  const http = new HaloHttpClient(config.baseUrl, auth);

  const ticketsApi = new TicketsApi(http);
  const usersApi = new UsersApi(http);
  const teamsApi = new TeamsApi(http);
  const agentsApi = new AgentsApi(http);
  const statusApi = new StatusApi(http);
  const actionsApi = new ActionsApi(http);
  const appointmentsApi = new AppointmentsApi(http);
  const assetsApi = new AssetsApi(http);
  const attachmentsApi = new AttachmentsApi(http);
  const clientsApi = new ClientsApi(http);
  const invoicesApi = new InvoicesApi(http);
  const itemsApi = new ItemsApi(http);
  const opportunitiesApi = new OpportunitiesApi(http);
  const projectsApi = new ProjectsApi(http);
  const reportsApi = new ReportsApi(http);
  const sitesApi = new SitesApi(http);
  const suppliersApi = new SuppliersApi(http);
  const ticketTypesApi = new TicketTypesApi(http);

  const allTools = [
    ...ticketTools.map((t) => ({ ...t, api: ticketsApi })),
    ...userTools.map((t) => ({ ...t, api: usersApi })),
    ...teamTools.map((t) => ({ ...t, api: teamsApi })),
    ...agentTools.map((t) => ({ ...t, api: agentsApi })),
    ...statusTools.map((t) => ({ ...t, api: statusApi })),
    ...actionTools.map((t) => ({ ...t, api: actionsApi })),
    ...appointmentTools.map((t) => ({ ...t, api: appointmentsApi })),
    ...assetTools.map((t) => ({ ...t, api: assetsApi })),
    ...attachmentTools.map((t) => ({ ...t, api: attachmentsApi })),
    ...clientTools.map((t) => ({ ...t, api: clientsApi })),
    ...invoiceTools.map((t) => ({ ...t, api: invoicesApi })),
    ...itemTools.map((t) => ({ ...t, api: itemsApi })),
    ...opportunityTools.map((t) => ({ ...t, api: opportunitiesApi })),
    ...projectTools.map((t) => ({ ...t, api: projectsApi })),
    ...reportTools.map((t) => ({ ...t, api: reportsApi })),
    ...siteTools.map((t) => ({ ...t, api: sitesApi })),
    ...supplierTools.map((t) => ({ ...t, api: suppliersApi })),
    ...ticketTypeTools.map((t) => ({ ...t, api: ticketTypesApi })),
  ];

  const server = new Server(
    { name: "halo-itsm-mcp", version: "1.0.0" },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: allTools.map((t) => ({
      name: t.name,
      description: t.description,
      inputSchema: t.inputSchema,
    })),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const tool = allTools.find((t) => t.name === name);

    if (!tool) {
      throw new Error(`Unknown tool: ${name}`);
    }

    try {
      const result = await tool.handler(args ?? {}, tool.api as never);
      return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return { content: [{ type: "text", text: `Error: ${message}` }], isError: true };
    }
  });

  return server;
}

export async function runStdioServer() {
  const server = buildServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
