export interface Feature {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
  }
  
 export interface Stat {
    value: string;
    label: string;
    color: string;
  }