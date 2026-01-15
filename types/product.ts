export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface CustomPerfume {
  id: string;
  name: string;
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
  bottleSize: '30ml' | '50ml' | '100ml';
  price: number;
  image?: string;
}

