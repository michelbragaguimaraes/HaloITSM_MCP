import type { AssetsApi } from "../../api/assets.js";

export const listAssetsTool = {
  name: "halo_list_assets",
  description: "List Halo assets/devices with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      clientId: { type: "integer", description: "Filter by client ID" },
      siteId: { type: "integer", description: "Filter by site ID" },
      assetTypeId: { type: "integer", description: "Filter by asset type ID" },
      statusId: { type: "integer", description: "Filter by status ID" },
      includeInactive: { type: "boolean", description: "Include inactive assets" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, assetsApi: AssetsApi) => {
    const assets = await assetsApi.list({
      search: input.search as string | undefined,
      clientId: input.clientId as number | undefined,
      siteId: input.siteId as number | undefined,
      assetTypeId: input.assetTypeId as number | undefined,
      statusId: input.statusId as number | undefined,
      includeInactive: input.includeInactive as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { assets, count: assets.length };
  },
};

export const getAssetTool = {
  name: "halo_get_asset",
  description: "Get a single Halo asset by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The asset ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, assetsApi: AssetsApi) => {
    const asset = await assetsApi.getById(input.id as number);
    return { asset };
  },
};

export const createAssetTool = {
  name: "halo_create_asset",
  description: "Create a new Halo asset.",
  inputSchema: {
    type: "object" as const,
    properties: {
      inventoryNumber: { type: "string", description: "Inventory number" },
      assetTag: { type: "string", description: "Asset tag" },
      clientId: { type: "integer", description: "Client ID" },
      siteId: { type: "integer", description: "Site ID" },
      assetTypeId: { type: "integer", description: "Asset type ID" },
      statusId: { type: "integer", description: "Status ID" },
      serialNumber: { type: "string", description: "Serial number" },
      notes: { type: "string", description: "Notes" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, assetsApi: AssetsApi) => {
    const asset = await assetsApi.create({
      inventory_number: input.inventoryNumber as string | undefined,
      asset_tag: input.assetTag as string | undefined,
      client_id: input.clientId as number | undefined,
      site_id: input.siteId as number | undefined,
      assettype_id: input.assetTypeId as number | undefined,
      status_id: input.statusId as number | undefined,
      serial_number: input.serialNumber as string | undefined,
      notes: input.notes as string | undefined,
    });
    return { asset };
  },
};

export const deleteAssetTool = {
  name: "halo_delete_asset",
  description: "Delete a Halo asset.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The asset ID to delete" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, assetsApi: AssetsApi) => {
    await assetsApi.delete(input.id as number);
    return { success: true };
  },
};

export const assetTools = [listAssetsTool, getAssetTool, createAssetTool, deleteAssetTool];
