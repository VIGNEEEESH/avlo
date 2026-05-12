export interface TechnicalSpec {
  fabric: string;
  weight: string;
  origin: string;
  details: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  specs: TechnicalSpec;
  modelUrl: string; // URL path to the 3D glTF model
  colors: string[]; // Hex codes or color names
}

// Sample placeholder data
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "avlo-001",
    name: "The Essential Overcoat",
    description: "A masterclass in restraint. Tailored for precision with zero excess.",
    price: 850,
    specs: {
      fabric: "100% Cashmere-Wool Blend",
      weight: "550 gsm",
      origin: "Biella, Italy",
      details: ["Hand-stitched lapels", "Hidden placket", "Cupro lining"]
    },
    modelUrl: "/models/overcoat.glb",
    colors: ["#1A1A1A", "#002366"]
  },
  {
    id: "avlo-002",
    name: "Precision Trouser",
    description: "Structural integrity meets fluid movement. The ultimate daily armor.",
    price: 320,
    specs: {
      fabric: "Technical Gabardine",
      weight: "320 gsm",
      origin: "Kobe, Japan",
      details: ["Water-repellent finish", "Adjustable side tabs", "Reinforced seams"]
    },
    modelUrl: "/models/trouser.glb",
    colors: ["#2D5A27", "#1A1A1A"]
  },
  {
    id: "avlo-003",
    name: "Merino Mock Neck",
    description: "Thermal regulation wrapped in seamless architecture.",
    price: 210,
    specs: {
      fabric: "Extra-fine Merino Wool",
      weight: "200 gsm",
      origin: "Melbourne, Australia",
      details: ["Seamless knit construction", "Ribbed collar", "Odor resistant"]
    },
    modelUrl: "/models/sweater.glb",
    colors: ["#F5F5DC", "#002366"]
  }
];
