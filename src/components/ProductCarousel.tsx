export function ProductCarousel() {
  return (
    <div className="w-full h-48 sm:h-72 bg-gradient-to-r from-flipkart-blue to-blue-600 rounded-lg shadow-flipkart flex items-center justify-between px-8 text-white my-4">
      <div className="space-y-2">
        <span className="bg-flipkart-yellow text-flipkart-dark text-xs font-bold px-2 py-1 rounded">MEGA SALE</span>
        <h1 className="text-2xl sm:text-4xl font-extrabold">Top Brands, Lowest Prices!</h1>
        <p className="text-sm sm:text-base text-blue-100">Smartphones, Laptops, Fashion & more with fast delivery.</p>
      </div>
    </div>
  );
}