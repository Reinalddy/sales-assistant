export type Role = 'admin' | 'marketing';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  total_closing: number;
  role: Role;
}

export type LeadStatus = 'pending' | 'closing' | 'failed';

export interface Lead {
  id: string;
  user_id: string;
  customer_name: string;
  customer_phone: string;
  needs: string;
  notes: string;
  status: LeadStatus;
  created_at: string;
}
