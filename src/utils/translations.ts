export const translations = {
  en: {
    // Navigation
    searchPlaceholder: 'Search products...',
    cart: 'Shopping Cart',
    account: 'Account',
    theme: 'Theme',
    
    // Products
    products: 'Products',
    productFound: 'product found',
    productsFound: 'products found',
    noProducts: 'No products found',
    tryFilters: 'Try adjusting your filters',
    
    // Filters
    filters: 'Filters',
    clearFilters: 'Clear All Filters',
    sortBy: 'Sort By',
    priceRange: 'Price Range',
    categories: 'Categories',
    brands: 'Brands',
    minRating: 'Minimum Rating',
    allRatings: 'All Ratings',
    stars: 'Stars',
    newest: 'Newest',
    priceLowHigh: 'Price: Low to High',
    priceHighLow: 'Price: High to Low',
    rating: 'Rating',
    
    // Product Card
    inStock: 'In Stock',
    lowStock: 'Low Stock',
    outOfStock: 'Out of Stock',
    addToCart: 'Add to Cart',
    quickView: 'Quick View',
    reviews: 'reviews',
    
    // Cart
    yourCartEmpty: 'Your cart is empty',
    continueShopping: 'Continue Shopping',
    subtotal: 'Subtotal',
    tax: 'Tax (10%)',
    shipping: 'Shipping',
    free: 'Free',
    total: 'Total',
    proceedCheckout: 'Proceed to Checkout',
    remove: 'Remove',
    
    // Quick View
    ratingLabel: 'Rating',
    addToCartLabel: 'Add to Cart',
  },
  ar: {
    // Navigation
    searchPlaceholder: 'ابحث عن المنتجات...',
    cart: 'سلة التسوق',
    account: 'الحساب',
    theme: 'المظهر',
    
    // Products
    products: 'المنتجات',
    productFound: 'منتج موجود',
    productsFound: 'منتجات موجودة',
    noProducts: 'لم يتم العثور على منتجات',
    tryFilters: 'حاول تعديل المرشحات',
    
    // Filters
    filters: 'المرشحات',
    clearFilters: 'مسح جميع المرشحات',
    sortBy: 'ترتيب حسب',
    priceRange: 'نطاق السعر',
    categories: 'الفئات',
    brands: 'العلامات التجارية',
    minRating: 'الحد الأدنى للتقييم',
    allRatings: 'جميع التقييمات',
    stars: 'نجوم',
    newest: 'الأحدث',
    priceLowHigh: 'السعر: من الأقل إلى الأعلى',
    priceHighLow: 'السعر: من الأعلى إلى الأقل',
    rating: 'التقييم',
    
    // Product Card
    inStock: 'متوفر',
    lowStock: 'مخزون منخفض',
    outOfStock: 'نفد المخزون',
    addToCart: 'أضف إلى السلة',
    quickView: 'عرض سريع',
    reviews: 'تقييمات',
    
    // Cart
    yourCartEmpty: 'سلة التسوق فارغة',
    continueShopping: 'متابعة التسوق',
    subtotal: 'المجموع الفرعي',
    tax: 'الضريبة (10%)',
    shipping: 'الشحن',
    free: 'مجاني',
    total: 'الإجمالي',
    proceedCheckout: 'المتابعة إلى الدفع',
    remove: 'إزالة',
    
    // Quick View
    ratingLabel: 'التقييم',
    addToCartLabel: 'أضف إلى السلة',
  },
};

export type TranslationKey = keyof typeof translations.en;

