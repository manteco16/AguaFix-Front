export type Severity = 'low' | 'medium' | 'high';

export interface User {
  id: number;
  name: string;
  email: string;
  isNotificationEnabled: boolean;
}

export interface Report {
  id: number;
  address: string;
  description: string;
  severity: Severity;
  reporterPhone: string;
  isResolved: boolean;
  photoUrl: string | null;
  repairPhotoUrl: string | null;
  createdAt: string;
}
