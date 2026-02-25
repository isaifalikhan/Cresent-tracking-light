export interface Vehicle {
  id: string;
  name: string;
  plate: string;
  status: 'moving' | 'stopped' | 'idle' | 'offline';
  speed: number;
  fuel: number;
  location: { lat: number; lng: number; address: string };
  driver: string;
  lastUpdate: string;
  odometer: number;
  ignition: boolean;
  battery: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive';
  avatar?: string;
  phone: string;
  company: string;
  vehiclesCount: number;
  subscriptionPlan: 'basic' | 'pro' | 'enterprise';
  lastLogin: string;
}

export const dummyVehicles: Vehicle[] = [
  {
    id: 'v1',
    name: 'Toyota Corolla',
    plate: 'ABC-123',
    status: 'moving',
    speed: 65,
    fuel: 75,
    location: { lat: 24.8607, lng: 67.0011, address: 'M.A. Jinnah Road, Karachi' },
    driver: 'Ahmed Khan',
    lastUpdate: 'Just now',
    odometer: 125430,
    ignition: true,
    battery: 12.4
  },
  {
    id: 'v2',
    name: 'Honda Civic',
    plate: 'XYZ-789',
    status: 'stopped',
    speed: 0,
    fuel: 45,
    location: { lat: 24.9056, lng: 67.0822, address: 'Gulshan-e-Iqbal, Karachi' },
    driver: 'Sara Ali',
    lastUpdate: '5 mins ago',
    odometer: 89200,
    ignition: false,
    battery: 12.6
  },
  {
    id: 'v3',
    name: 'Suzuki Cultus',
    plate: 'BCA-456',
    status: 'idle',
    speed: 0,
    fuel: 60,
    location: { lat: 24.8270, lng: 67.0251, address: 'Clifton, Karachi' },
    driver: 'Bilal Ahmed',
    lastUpdate: '2 mins ago',
    odometer: 45000,
    ignition: true,
    battery: 12.2
  },
  {
    id: 'v4',
    name: 'Truck Hino',
    plate: 'TUV-999',
    status: 'offline',
    speed: 0,
    fuel: 20,
    location: { lat: 24.8920, lng: 67.1030, address: 'Korangi Industrial Area, Karachi' },
    driver: 'Rafiq Bhai',
    lastUpdate: '2 hours ago',
    odometer: 250100,
    ignition: false,
    battery: 11.8
  },
  {
    id: 'v5',
    name: 'Toyota Hilux',
    plate: 'GHI-321',
    status: 'moving',
    speed: 80,
    fuel: 90,
    location: { lat: 24.9462, lng: 67.1236, address: 'Super Highway, Karachi' },
    driver: 'Kamran Shah',
    lastUpdate: 'Just now',
    odometer: 15600,
    ignition: true,
    battery: 12.8
  }
];

export const dummyUsers: User[] = [
  {
    id: 'u1',
    name: 'Saif Ali',
    email: 'saif@example.com',
    role: 'admin',
    status: 'active',
    phone: '+92 300 1234567',
    company: 'Crescent Logistics',
    vehiclesCount: 15,
    subscriptionPlan: 'enterprise',
    lastLogin: 'Today, 10:30 AM'
  },
  {
    id: 'u2',
    name: 'Fatima Hassan',
    email: 'fatima@example.com',
    role: 'user',
    status: 'active',
    phone: '+92 321 9876543',
    company: 'Hassan Transport',
    vehiclesCount: 5,
    subscriptionPlan: 'pro',
    lastLogin: 'Yesterday, 4:15 PM'
  },
  {
    id: 'u3',
    name: 'Zain Malik',
    email: 'zain@example.com',
    role: 'user',
    status: 'inactive',
    phone: '+92 333 5556667',
    company: 'Malik Builders',
    vehiclesCount: 2,
    subscriptionPlan: 'basic',
    lastLogin: '3 days ago'
  }
];

export const dummyStats = {
  totalVehicles: 25,
  moving: 12,
  stopped: 8,
  idle: 3,
  offline: 2,
  totalDistance: 1250,
  fuelConsumed: 450,
  alerts: 5
};

export const dummyAlerts = [
  { id: 1, type: 'warning', message: 'Overspeeding detected - Toyota Corolla (ABC-123)', time: '10:45 AM' },
  { id: 2, type: 'critical', message: 'Low Battery - Truck Hino (TUV-999)', time: '09:30 AM' },
  { id: 3, type: 'info', message: 'Geofence Entry - Honda Civic (XYZ-789)', time: '08:15 AM' },
  { id: 4, type: 'warning', message: 'Harsh Braking - Toyota Hilux (GHI-321)', time: 'Yesterday' },
];
