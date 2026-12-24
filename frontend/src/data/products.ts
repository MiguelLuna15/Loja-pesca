// Como é um produto da loja: os campos que todo produto precisa ter
export type Product = {
  id: number;       // número de identificação (1, 2, 3...)
  name: string;     // nome do produto (texto)
  price: number;    // preço em centavos: R$ 89,90 vira 8990
  category: string; // categoria (texto)
};