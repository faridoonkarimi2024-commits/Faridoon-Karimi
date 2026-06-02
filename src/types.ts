export interface Announcement {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  date: string;
}

export interface Tour {
  id: string;
  destination: string;
  price: string;
  duration: string;
  image: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  details: string[];
}

export interface UserRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  details: {
    origin?: string;
    destination?: string;
    travelDate?: string;
    flightType?: string;
    creditCountry?: string;
    creditAmount?: string;
    creditPhone?: string;
    passportLocation?: string;
    scholarshipLevel?: string;
    subject?: string;
    notes?: string;
  };
  status: 'جدید' | 'تحت بررسی' | 'تکمیل شده';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface SiteSettings {
  logo: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  whatsappGroupLink: string;
  facebookLink: string;
  telegramLink: string;
  heroText: string;
}
