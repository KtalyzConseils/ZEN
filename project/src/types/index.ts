export type LeadSource = "DIAGNOSTIC" | "REPORT" | "SIMULATOR" | "CONTACT" | "WHATSAPP";

export interface Lead {
  id: string;
  source: LeadSource;
  fullname?: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
  simulatorIn?: Record<string, any>;
  simulatorOut?: { perteAnnuelle: number; detail?: Record<string, any> };
  created_at: string; // ISO
}

export interface User {
  id: string;
  email: string;
  name: string;
}