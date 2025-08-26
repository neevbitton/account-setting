export interface ProfileData {
  surname: string;
  'given name': string;
  email: string;
  phone: string;
  location: string;
  'organization name': string;
  'organization info': string;
}

export interface SecurityData {
  'current password': string;
  'new password': string;
  'confirm new password': string;
}

export interface BillingData {
  createdAt: string;
  'total sum': number;
  'payment date': string;
  'split across months': number;
  'subscribed at': string;
  'subscribed exp': string;
  cardBrand?: string;
  cardLast4: string;
  cardExpiry: string;
}

export interface PreferencesData {
  emailNotifications: boolean;
}

export type TabType = 'profile' | 'security' | 'billing' | 'preferences';