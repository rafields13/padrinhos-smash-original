export interface Product {
  id: string;
  name: string;
  price: string;
  desc: string;
  img: string;
  tag?: string | null;
}

export interface Products {
  maisPedidos: Product[];
  combos: Product[];
  molhos: Product[];
  bebidas: Product[];
}
