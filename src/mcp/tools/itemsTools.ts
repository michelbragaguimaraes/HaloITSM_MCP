import type { ItemsApi } from "../../api/items.js";

export const listItemsTool = {
  name: "halo_list_items",
  description: "List Halo items with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      assetTypeId: { type: "integer", description: "Filter by asset type ID" },
      assetGroupId: { type: "integer", description: "Filter by asset group ID" },
      supplierId: { type: "integer", description: "Filter by supplier ID" },
      includeInactive: { type: "boolean", description: "Include inactive items" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, itemsApi: ItemsApi) => {
    const items = await itemsApi.list({
      search: input.search as string | undefined,
      assetTypeId: input.assetTypeId as number | undefined,
      assetGroupId: input.assetGroupId as number | undefined,
      supplierId: input.supplierId as number | undefined,
      includeInactive: input.includeInactive as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { items, count: items.length };
  },
};

export const getItemTool = {
  name: "halo_get_item",
  description: "Get a single Halo item by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The item ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, itemsApi: ItemsApi) => {
    const item = await itemsApi.getById(input.id as number);
    return { item };
  },
};

export const createItemTool = {
  name: "halo_create_item",
  description: "Create a new Halo item.",
  inputSchema: {
    type: "object" as const,
    properties: {
      name: { type: "string", description: "Item name" },
      partNumber: { type: "string", description: "Part number" },
      assetTypeId: { type: "integer", description: "Asset type ID" },
      supplierId: { type: "integer", description: "Supplier ID" },
      basePrice: { type: "number", description: "Base price" },
      baseCost: { type: "number", description: "Base cost" },
    },
    required: ["name"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, itemsApi: ItemsApi) => {
    const item = await itemsApi.create({
      name: input.name as string,
      part_number: input.partNumber as string | undefined,
      assettype_id: input.assetTypeId as number | undefined,
      supplier_id: input.supplierId as number | undefined,
      baseprice: input.basePrice as number | undefined,
      basecost: input.baseCost as number | undefined,
    });
    return { item };
  },
};

export const itemTools = [listItemsTool, getItemTool, createItemTool];
