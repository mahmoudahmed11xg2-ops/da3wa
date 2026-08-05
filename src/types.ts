export interface RSVPFormData {
  name: string;
  phone: string;
  phoneCountryCode: string;
  attending: 'yes' | 'no';
  partySize: number;
  message: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
