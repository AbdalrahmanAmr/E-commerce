import { Product } from "../types/product.types";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: {
      en: "Wireless Bluetooth Headphones",
      ar: "سماعات لاسلكية بلوتوث",
    },
    price: 199.99,
    salePrice: 149.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: { en: "Electronics", ar: "إلكترونيات" },
    brand: { en: "TechSound", ar: "تك ساوند" },
    rating: 4.5,
    reviewCount: 234,
    stock: "in-stock",
    stockCount: 50,
  },
  {
    id: "2",
    name: { en: "Smart Watch Pro", ar: "ساعة ذكية برو" },
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: { en: "Electronics", ar: "إلكترونيات" },
    brand: { en: "TechWear", ar: "تك وير" },
    rating: 4.8,
    reviewCount: 456,
    stock: "in-stock",
    stockCount: 30,
  },
  {
    id: "3",
    name: { en: "Classic Denim Jacket", ar: "جاكيت جينز كلاسيكي" },
    price: 89.99,
    salePrice: 69.99,
    image:
      "https://images.unsplash.com/photo-1537465978529-d23b17165b3b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
    category: { en: "Clothing", ar: "ملابس" },
    brand: { en: "FashionCo", ar: "فاشن كو" },
    rating: 4.3,
    reviewCount: 189,
    stock: "low-stock",
    stockCount: 5,
  },
  {
    id: "4",
    name: { en: "Running Shoes", ar: "حذاء جري" },
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: { en: "Sports", ar: "رياضة" },
    brand: { en: "SportMax", ar: "سبورت ماكس" },
    rating: 4.6,
    reviewCount: 312,
    stock: "in-stock",
    stockCount: 25,
  },
  {
    id: "5",
    name: { en: "Garden Tool Set", ar: "طقم أدوات الحديقة" },
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
    category: { en: "Home & Garden", ar: "المنزل والحديقة" },
    brand: { en: "GardenPro", ar: "جاردن برو" },
    rating: 4.2,
    reviewCount: 145,
    stock: "in-stock",
    stockCount: 40,
  },
  {
    id: "6",
    name: { en: "Laptop Stand", ar: "حامل لابتوب" },
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    category: { en: "Electronics", ar: "إلكترونيات" },
    brand: { en: "TechDesk", ar: "تك ديسك" },
    rating: 4.4,
    reviewCount: 278,
    stock: "in-stock",
    stockCount: 60,
  },
  {
    id: "7",
    name: { en: "Cotton T-Shirt", ar: "قميص قطني" },
    price: 24.99,
    salePrice: 19.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    category: { en: "Clothing", ar: "ملابس" },
    brand: { en: "BasicWear", ar: "بيسك وير" },
    rating: 4.1,
    reviewCount: 567,
    stock: "in-stock",
    stockCount: 100,
  },
  {
    id: "8",
    name: { en: "Yoga Mat", ar: "سجادة يوغا" },
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1646239646963-b0b9be56d6b5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    category: { en: "Sports", ar: "رياضة" },
    brand: { en: "FitLife", ar: "فت لايف" },
    rating: 4.7,
    reviewCount: 423,
    stock: "in-stock",
    stockCount: 35,
  },
  {
    id: "9",
    name: { en: "Indoor Plant Pot Set", ar: "طقم أصيص نباتات داخلي" },
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop",
    category: { en: "Home & Garden", ar: "المنزل والحديقة" },
    brand: { en: "PlantLife", ar: "بلانت لايف" },
    rating: 4.5,
    reviewCount: 198,
    stock: "low-stock",
    stockCount: 8,
  },
  {
    id: "10",
    name: { en: "Wireless Mouse", ar: "ماوس لاسلكي" },
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    category: { en: "Electronics", ar: "إلكترونيات" },
    brand: { en: "TechSound", ar: "تك ساوند" },
    rating: 4.3,
    reviewCount: 345,
    stock: "in-stock",
    stockCount: 75,
  },
  {
    id: "11",
    name: { en: "Hooded Sweatshirt", ar: "سترة بقلنسوة" },
    price: 59.99,
    salePrice: 44.99,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
    category: { en: "Clothing", ar: "ملابس" },
    brand: { en: "FashionCo", ar: "فاشن كو" },
    rating: 4.4,
    reviewCount: 267,
    stock: "in-stock",
    stockCount: 45,
  },
  {
    id: "12",
    name: { en: "Basketball", ar: "كرة سلة" },
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=400&fit=crop",
    category: { en: "Sports", ar: "رياضة" },
    brand: { en: "SportMax", ar: "سبورت ماكس" },
    rating: 4.6,
    reviewCount: 156,
    stock: "out-of-stock",
    stockCount: 0,
  },
];

export interface LocalizedString {
  en: string;
  ar: string;
}

export const categories: LocalizedString[] = [
  { en: "Electronics", ar: "إلكترونيات" },
  { en: "Clothing", ar: "ملابس" },
  { en: "Home & Garden", ar: "المنزل والحديقة" },
  { en: "Sports", ar: "رياضة" },
];

export const brands: LocalizedString[] = [
  { en: "TechSound", ar: "تك ساوند" },
  { en: "TechWear", ar: "تك وير" },
  { en: "FashionCo", ar: "فاشن كو" },
  { en: "SportMax", ar: "سبورت ماكس" },
  { en: "GardenPro", ar: "جاردن برو" },
  { en: "TechDesk", ar: "تك ديسك" },
  { en: "BasicWear", ar: "بيسك وير" },
  { en: "FitLife", ar: "فت لايف" },
  { en: "PlantLife", ar: "بلانت لايف" },
];
