import type { TeamsApi } from "../../api/teams.js";

export const listTeamsTool = {
  name: "halo_list_teams",
  description: "List Halo teams.",
  inputSchema: {
    type: "object" as const,
    properties: {
      myTeamsOnly: { type: "boolean", description: "Only return teams you are a member of" },
      showCounts: { type: "boolean", description: "Include ticket counts per team" },
      includeDisabled: { type: "boolean", description: "Include disabled teams" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, teamsApi: TeamsApi) => {
    const teams = await teamsApi.list({
      myTeamsOnly: input.myTeamsOnly as boolean | undefined,
      showCounts: input.showCounts as boolean | undefined,
      includeDisabled: input.includeDisabled as boolean | undefined,
    });
    return { teams, count: teams.length };
  },
};

export const getTeamTool = {
  name: "halo_get_team",
  description: "Get a single Halo team by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The team ID" },
      includeAgents: { type: "boolean", description: "Include agent details in the response" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, teamsApi: TeamsApi) => {
    const team = await teamsApi.getById(
      input.id as number,
      input.includeAgents as boolean | undefined
    );
    return { team };
  },
};

export const teamTools = [listTeamsTool, getTeamTool];
