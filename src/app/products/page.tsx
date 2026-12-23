"use client";
import { useState, useEffect } from "react";
import { Search, Filter, ChevronDown, Grid, List, ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { categories } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const itemsPerPage = 20;

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", currentPage.toString());
      params.set("limit", itemsPerPage.toString());
      if (selectedCategory !== "all") params.set("category", selectedCategory);
      if (searchQuery) params.set("search", searchQuery);
      params.set("sort", sortBy);
      if (priceRange.min) params.set("minPrice", priceRange.min);
      if (priceRange.max) params.set("maxPrice", priceRange.max);
      if (selectedBrands.length > 0) params.set("brand", selectedBrands.join(","));

      const response = await fetch(`/api/products?${params.toString()}`, { credentials: "include" });
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
        setTotalProducts(data.pagination.total);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, selectedCategory, searchQuery, sortBy, priceRange, selectedBrands]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const getUniqueBrands = () => {
    const brands = new Set<string>();
    products.forEach(p => brands.add(p.brand));
    return Array.from(brands).sort();
  };

  const availableBrands = getUniqueBrands();

  return (
    <div className="min-h-screen bg-flipkart-gray">
      {/* Page Header */}
      <div className="bg-white border-b border-flipkart-border px-4 py-3">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-flipkart-text">
                {selectedCategory !== "all"
                  ? categories.find(c => c.id === selectedCategory)?.name
                  : "All Products"}
              </h1>
              <p className="text-sm text-flipkart-text-light mt-1">
                {totalProducts} products found
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
                className="px-4 py-2 border border-flipkart-border rounded-[2px] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Best Discount</option>
              </select>

              <div className="flex items-center gap-1 bg-flipkart-gray rounded-[2px] p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded ${viewMode === "grid" ? "bg-white shadow-sm" : ""}`}
                  aria-label="Grid view"
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded ${viewMode === "list" ? "bg-white shadow-sm" : ""}`}
                  aria-label="List view"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filters Toggle */}
      <div className="md:hidden px-4 py-3 bg-white border-b border-flipkart-border">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray"
        >
          <Filter className="w-4 h-4" />
          <span>Filters</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Filters Sidebar */}
      <div className="max-w-[1600px] mx-auto px-4 py-4 flex">
        {/* Filters Sidebar */}
        <aside className={`hidden lg:block w-56 flex-shrink-0 transition-all duration-300 ${showFilters ? "" : "w-0 overflow-hidden opacity-0"}`}>
          <div className="bg-white rounded-lg border border-flipkart-border p-4 sticky top-20 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-flipkart-text">Filters</h3>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  setSortBy("newest");
                  setPriceRange({ min: "", max: "" });
                  setSelectedBrands([]);
                }}
                className="text-xs text-flipkart-blue hover:underline"
              >
                Clear All
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-4">
              <h4 className="font-medium text-sm mb-2">Category</h4>
              <div className="space-y-1">
                {categories.map(cat => (
                  <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value={cat.id}
                      checked={selectedCategory === cat.id}
                      onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
                      className="text-flipkart-blue focus:ring-flipkart-blue"
                    />
                    <span className="text-sm">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-4">
              <h4 className="font-medium text-sm mb-2">Price Range</h4>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                  className="flex-1 px-2 py-1.5 text-xs border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                />
                <span className="text-xs text-flipkart-text-light">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                  className="flex-1 px-2 py-1.5 text-xs border border-flipkart-border rounded-[2px] focus:outline-none focus:ring-2 focus:ring-flipkart-blue"
                />
              </div>
            </div>

            {/* Brand Filter */}
            <div className="mb-4">
              <h4 className="font-medium text-sm mb-2">Brand</h4>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {availableBrands.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedBrands([...selectedBrands, brand]);
                        } else {
                          setSelectedBrands(selectedBrands.filter(b => b !== brand));
                        }
                        setCurrentPage(1);
                      }}
                      className="text-flipkart-blue focus:ring-flipkart-blue"
                    />
                    <span className="text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1 min-w-0 ml-4 lg:ml-0">
          {/* Search Bar */}
          <div className="mb-4">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-flipkart-text-light w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => { if (e.key === "Enter") { e.preventDefault(); handleSearch(e as any); } }}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 h-10 bg-flipkart-gray border-0 rounded-[2px] text-sm focus:outline-none focus:ring-2 focus:ring-flipkart-blue focus:bg-white"
              />
            </form>
          </div>

          {/* Products */}
          {loading ? (
            <div className={`grid gap-4 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "space-y-4"}`}>
              {[...Array(12)].map((_, i) => (
                <div key={i} className="bg-white rounded-[4px] shadow-flipkart border border-flipkart-border/60 p-3 animate-pulse">
                  <div className="aspect-square bg-flipkart-gray rounded-[2px] mb-3"></div>
                  <div className="h-4 bg-flipkart-gray rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-flipkart-gray rounded w-1/2 mb-2"></div>
                  <div className="h-5 bg-flipkart-gray rounded w-1/4"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-flipkart-text mb-2">No products found</h3>
              <p className="text-flipkart-text-light mb-4">Try adjusting your filters or search terms</p>
              <Button variant="secondary" onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
                setPriceRange({ min: "", max: "" });
                setSelectedBrands([]);
              }}>
                Clear All Filters
              </Button>
            </div>
          ) : (
            <>
              <div className={`gap-4 ${viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
                : "space-y-4"}`}>
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalProducts > itemsPerPage && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex gap-1">
                    {Array.from({ length: Math.min(5, Math.ceil(totalProducts / itemsPerPage)) }, (_, i) => {
                      const pageNum = i + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-10 h-10 rounded-[2px] text-sm font-medium transition-colors ${
                            currentPage === pageNum
                              ? "bg-flipkart-blue text-white"
                              : "border border-flipkart-border hover:bg-flipkart-gray"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    {Math.ceil(totalProducts / itemsPerPage) > 5 && (
                      <>
                        <span className="w-10 h-10 flex items-center justify-center text-flipkart-text-light">...</span>
                        <button
                          onClick={() => setCurrentPage(Math.ceil(totalProducts / itemsPerPage))}
                          className="w-10 h-10 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray"
                        >
                          {Math.ceil(totalProducts / itemsPerPage)}
                        </button>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => setCurrentPage(p => Math.min(Math.ceil(totalProducts / itemsPerPage), p + 1))}
                    disabled={currentPage === Math.ceil(totalProducts / itemsPerPage)}
                    className="px-4 py-2 border border-flipkart-border rounded-[2px] text-sm hover:bg-flipkart-gray disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const itemsPerPage = 20;