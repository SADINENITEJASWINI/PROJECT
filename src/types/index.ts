export interface User {
  id: string;
  name: string;
  email: string;
  role: 'doctor' | 'admin' | 'patient';
  specialization?: string;
  department?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: string;
  bloodType: string;
  allergies: string[];
  medicalHistory: MedicalRecord[];
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  symptoms: string;
  treatment: string;
  prescriptions: Prescription[];
  notes: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'consultation' | 'follow-up' | 'emergency';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  items: BillItem[];
  totalAmount: number;
  status: 'pending' | 'paid' | 'overdue';
  dueDate: string;
}

export interface BillItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  schedule: ScheduleSlot[];
}

export interface ScheduleSlot {
  day: string;
  startTime: string;
  endTime: string;
  available: boolean;
}