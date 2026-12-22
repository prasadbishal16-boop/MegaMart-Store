import { Product, Category } from "@/types";

export const categories: Category[] = [
  { id: "mobiles", name: "Mobiles", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80", subCategories: ["Smartphones", "Feature Phones", "Accessories"] },
  { id: "electronics", name: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80", subCategories: ["Laptops", "Tablets", "Audio", "Cameras"] },
  { id: "fashion", name: "Fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&q=80", subCategories: ["Men", "Women", "Footwear", "Watches"] },
  { id: "home", name: "Home & Furniture", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=150&q=80", subCategories: ["Furniture", "Kitchen", "Decor"] },
  { id: "appliances", name: "Appliances", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=150&q=80", subCategories: ["TVs", "Refrigerators", "Washing Machines", "ACs"] },
  { id: "beauty", name: "Beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=150&q=80", subCategories: ["Makeup", "Skincare", "Haircare"] },
  { id: "grocery", name: "Grocery", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80", subCategories: ["Food", "Beverages", "Personal Care"] },
];

const mockImages: Record<string, string[]> = {
  mobiles: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80"
  ],
  electronics: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
  ],
  fashion: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
  ],
  home: [
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=400&q=80"
  ],
  appliances: [
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80"
  ],
  beauty: [
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80"
  ],
  grocery: [
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80"
  ],
};

const generateProducts = (): Product[] => {
  const products: Product[] = [];
  const brands = { 
    mobiles: ["Samsung", "Apple", "Xiaomi", "Realme", "Vivo"], 
    electronics: ["HP", "Dell", "Lenovo", "Sony", "Boat"], 
    fashion: ["Nike", "Adidas", "Levis", "Puma", "Titan"], 
    appliances: ["LG", "Whirlpool", "Godrej", "Samsung", "Voltas"] 
  };
  
  categories.forEach(cat => {
    const catBrands = brands[cat.id as keyof typeof brands] || ["Generic"];
    const catImages = mockImages[cat.id] || ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80"];
    
    for (let i = 1; i <= 8; i++) {
      const brand = catBrands[Math.floor(Math.random() * catBrands.length)];
      const price = Math.floor(Math.random() * 50000) + 500;
      const discount = Math.floor(Math.random() * 40) + 5;
      const originalPrice = Math.round(price / (1 - discount / 100));
      
      products.push({
        id: `${cat.id}-${i}`,
        name: `${brand} ${cat.name.slice(0, -1)} ${i} Pro`,
        description: `Premium quality ${brand} ${cat.name.toLowerCase()} for the best experience.`,
        price,
        originalPrice,
        discount,
        images: catImages,
        category: cat.id,
        subCategory: cat.subCategories?.[0] || "General",
        brand,
        rating: parseFloat((3.8 + Math.random() * 1.2).toFixed(1)),
        reviewCount: Math.floor(Math.random() * 2000) + 50,
        inStock: true,
        variants: cat.id === "mobiles" ? [{ name: "Color", values: ["Black", "Blue"] }] : undefined,
        specs: { "Brand": brand, "Warranty": "1 Year" },
      });
    }
  });
  return products;
};

export const products = generateProducts();

export const getProductById = (id: string) => products.find(p => p.id === id);