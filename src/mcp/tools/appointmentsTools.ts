import type { AppointmentsApi } from "../../api/appointments.js";

export const listAppointmentsTool = {
  name: "halo_list_appointments",
  description: "List Halo appointments with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      agentId: { type: "integer", description: "Filter by agent ID" },
      clientId: { type: "integer", description: "Filter by client ID" },
      startDate: { type: "string", description: "Filter by start date (YYYY-MM-DD)" },
      endDate: { type: "string", description: "Filter by end date (YYYY-MM-DD)" },
      appointmentType: { type: "integer", description: "Filter by appointment type" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, appointmentsApi: AppointmentsApi) => {
    const appointments = await appointmentsApi.list({
      agentId: input.agentId as number | undefined,
      clientId: input.clientId as number | undefined,
      startDate: input.startDate as string | undefined,
      endDate: input.endDate as string | undefined,
      appointmentType: input.appointmentType as number | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { appointments, count: appointments.length };
  },
};

export const getAppointmentTool = {
  name: "halo_get_appointment",
  description: "Get a single Halo appointment by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The appointment ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, appointmentsApi: AppointmentsApi) => {
    const appointment = await appointmentsApi.getById(input.id as number);
    return { appointment };
  },
};

export const createAppointmentTool = {
  name: "halo_create_appointment",
  description: "Create a new Halo appointment.",
  inputSchema: {
    type: "object" as const,
    properties: {
      subject: { type: "string", description: "Appointment subject" },
      startDate: { type: "string", description: "Start date/time (ISO 8601)" },
      endDate: { type: "string", description: "End date/time (ISO 8601)" },
      agentId: { type: "integer", description: "Agent ID" },
      clientId: { type: "integer", description: "Client ID" },
      ticketId: { type: "integer", description: "Related ticket ID" },
      location: { type: "string", description: "Appointment location" },
      notes: { type: "string", description: "Appointment notes" },
    },
    required: ["subject", "startDate", "endDate"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, appointmentsApi: AppointmentsApi) => {
    const appointment = await appointmentsApi.create({
      subject: input.subject as string,
      start_date: input.startDate as string,
      end_date: input.endDate as string,
      agent_id: input.agentId as number | undefined,
      client_id: input.clientId as number | undefined,
      ticket_id: input.ticketId as number | undefined,
      location: input.location as string | undefined,
      notes: input.notes as string | undefined,
    });
    return { appointment };
  },
};

export const deleteAppointmentTool = {
  name: "halo_delete_appointment",
  description: "Delete a Halo appointment.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The appointment ID to delete" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, appointmentsApi: AppointmentsApi) => {
    await appointmentsApi.delete(input.id as number);
    return { success: true };
  },
};

export const appointmentTools = [listAppointmentsTool, getAppointmentTool, createAppointmentTool, deleteAppointmentTool];
