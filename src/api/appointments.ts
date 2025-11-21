import type { HaloHttpClient } from "./httpClient.js";

export interface AppointmentListParams {
  agentId?: number;
  clientId?: number;
  startDate?: string;
  endDate?: string;
  appointmentType?: number;
  page?: number;
  pageSize?: number;
}

export interface Appointment {
  id: number;
  subject?: string;
  start_date?: string;
  end_date?: string;
  agent_id?: number;
  client_id?: number;
  ticket_id?: number;
  appointment_type?: number;
  location?: string;
  notes?: string;
  [key: string]: unknown;
}

export interface AppointmentCreateInput {
  subject: string;
  start_date: string;
  end_date: string;
  agent_id?: number;
  client_id?: number;
  ticket_id?: number;
  appointment_type?: number;
  location?: string;
  notes?: string;
  [key: string]: unknown;
}

export class AppointmentsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: AppointmentListParams = {}): Promise<Appointment[]> {
    const query: Record<string, unknown> = {};
    if (params.agentId !== undefined) query.agent_id = params.agentId;
    if (params.clientId !== undefined) query.client_id = params.clientId;
    if (params.startDate) query.start_date = params.startDate;
    if (params.endDate) query.end_date = params.endDate;
    if (params.appointmentType !== undefined) query.appointment_type = params.appointmentType;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ appointments: Appointment[] }>("/Appointment", query);
    return response.appointments || [];
  }

  async getById(id: number): Promise<Appointment> {
    return this.http.get<Appointment>(`/Appointment/${id}`);
  }

  async create(input: AppointmentCreateInput): Promise<Appointment> {
    const response = await this.http.post<Appointment[]>("/Appointment", [input]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Appointment/${id}`);
  }
}
