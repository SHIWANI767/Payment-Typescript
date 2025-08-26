export interface Product {
  title: string;
  description: string;
  image: string;
  price: string;
  tag: string;
}

export const products: Product[] = [
  {
    title: "Wireless Headphones",
    description:
      "Ultra-light cushioning, breathable mesh upper, and responsive soles engineered for all-day comfort and speed.",
    image: "/images/product_img.avif",
    price: "₹6,499 ",
    tag: "Sale",
  },
  {
    title: "HushTone Pro ANC",
    description:
      "Studio-grade ANC, 40-hour battery life, and plush memory-foam cushions for immersive listening anywhere.",
    image: "/images/out_stock.avif",
    price: "₹4,499 ",
    tag: "Out of Stock",
  },
];
