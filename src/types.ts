export interface Project {
  id: string;
  title: string;
  description: string;
  repo_url: string;
  demo_url: string;
  thumbnail_url: string;
  technologies: string[];
  created_at: string;
  featured: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url: string;
  image_url: string;
  description: string;
  created_at: string;
}

export interface Socials {
  github?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
}

export interface PortfolioSettings {
  name: string;
  bio: string;
  email: string;
  phone?: string;
  location?: string;
  avatar_url?: string;
  socials: Socials;
}

export interface SystemStatus {
  activeEngine: string;
  supabaseConnected: boolean;
  supabaseUrl: string;
  localUploadsCount: number;
  serverTime: string;
}
