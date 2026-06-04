/**
 * Types & Interfaces for CDP TechSolution Enterprise Portal
 */

export type ActiveTab = 'home' | 'hardware' | 'repairs' | 'hotel-it' | 'contact';

export interface Product {
  id: string;
  name: string;
  category: 'Workstations' | 'Laptops' | 'Networking' | 'CCTV & Security' | 'Accessories';
  price: number;
  brand: string;
  image: string;
  description: string;
  specifications: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export interface RepairRequest {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  deviceType: 'Workstation' | 'Laptop' | 'Server/Network' | 'CCTV System' | 'Other';
  urgency: 'Standard' | 'Urgent' | 'Critical SLA';
  description: string;
  symptoms: string[];
  status: 'Received' | 'Diagnosing' | 'Repairing' | 'Ready';
  dateCreated: string;
}

export interface InteractiveQuote {
  workstations: number;
  laptops: number;
  accessPoints: number;
  cctvCameras: number;
  servers: number;
  supportTier: 'standard' | 'premium' | 'enterprise';
  additionalServices: {
    architecturalDesign: boolean;
    cablingInstallation: boolean;
    pmsIntegration: boolean;
  };
}
