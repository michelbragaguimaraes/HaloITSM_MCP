import type { SuppliersApi } from "../../api/suppliers.js";

export const listSuppliersTool = {
  name: "halo_list_suppliers",
  description: "List Halo suppliers with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      includeInactive: { type: "boolean", description: "Include inactive suppliers" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, suppliersApi: SuppliersApi) => {
    const suppliers = await suppliersApi.list({
      search: input.search as string | undefined,
      includeInactive: input.includeInactive as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { suppliers, count: suppliers.length };
  },
};

export const getSupplierTool = {
  name: "halo_get_supplier",
  description: "Get a single Halo supplier by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The supplier ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, suppliersApi: SuppliersApi) => {
    const supplier = await suppliersApi.getById(input.id as number);
    return { supplier };
  },
};

export const createSupplierTool = {
  name: "halo_create_supplier",
  description: "Create a new Halo supplier.",
  inputSchema: {
    type: "object" as const,
    properties: {
      name: { type: "string", description: "Supplier name" },
      address: { type: "string", description: "Address" },
      town: { type: "string", description: "Town/City" },
      postcode: { type: "string", description: "Postcode/ZIP" },
      country: { type: "string", description: "Country" },
      phone: { type: "string", description: "Phone number" },
      email: { type: "string", description: "Email address" },
      website: { type: "string", description: "Website URL" },
    },
    required: ["name"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, suppliersApi: SuppliersApi) => {
    const supplier = await suppliersApi.create({
      name: input.name as string,
      address: input.address as string | undefined,
      town: input.town as string | undefined,
      postcode: input.postcode as string | undefined,
      country: input.country as string | undefined,
      phone: input.phone as string | undefined,
      email: input.email as string | undefined,
      website: input.website as string | undefined,
    });
    return { supplier };
  },
};

export const updateSupplierTool = {
  name: "halo_update_supplier",
  description: "Update an existing Halo supplier.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The supplier ID to update" },
      name: { type: "string", description: "Supplier name" },
      address: { type: "string", description: "Address" },
      phone: { type: "string", description: "Phone number" },
      email: { type: "string", description: "Email address" },
      website: { type: "string", description: "Website URL" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, suppliersApi: SuppliersApi) => {
    const supplier = await suppliersApi.update(input.id as number, {
      name: input.name as string | undefined,
      address: input.address as string | undefined,
      phone: input.phone as string | undefined,
      email: input.email as string | undefined,
      website: input.website as string | undefined,
    });
    return { supplier };
  },
};

export const supplierTools = [listSuppliersTool, getSupplierTool, createSupplierTool, updateSupplierTool];
