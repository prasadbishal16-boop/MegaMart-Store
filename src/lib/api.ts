// API utility functions for frontend
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    credentials: "include", // Include cookies for auth
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }

  return data;
}

// Products API
export const productsApi = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    sort?: string;
    minPrice?: number;
    maxPrice?: number;
    brand?: string;
    inStock?: boolean;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.set(key, String(value));
        }
      });
    }
    return fetchApi<{
      success: boolean;
      products: any[];
      pagination: { page: number; limit: number; total: number; totalPages: number };
    }>(`/api/products?${searchParams.toString()}`);
  },

  getById: (id: string) =>
    fetchApi<{ success: boolean; product: any }>(`/api/products/${id}`),

  // Admin only
  create: (data: any) =>
    fetchApi<{ success: boolean; product: any }>("/api/products", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  update: (id: string, data: any) =>
    fetchApi<{ success: boolean; product: any }>(`/api/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(data)
    }),

  delete: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/api/products/${id}`, {
      method: "DELETE"
    })
};

// Cart API
export const cartApi = {
  get: () =>
    fetchApi<{
      success: boolean;
      items: any[];
      summary: { subtotal: number; originalTotal: number; savings: number; itemCount: number; itemTypes: number };
    }>("/api/cart"),

  add: (productId: string, quantity?: number, variant?: any) =>
    fetchApi<{ success: boolean; message: string; cartItem: any }>("/api/cart", {
      method: "POST",
      body: JSON.stringify({ productId, quantity, variant })
    }),

  update: (productId: string, quantity: number) =>
    fetchApi<{ success: boolean; cartItem: any }>(`/api/cart/${productId}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity })
    }),

  remove: (productId: string) =>
    fetchApi<{ success: boolean; message: string }>(`/api/cart?productId=${productId}`, {
      method: "DELETE"
    })
};

// Orders API
export const ordersApi = {
  get: () =>
    fetchApi<{ success: boolean; orders: any[] }>("/api/orders"),

  create: (data: { addressId: string; paymentMethod: string; paymentId?: string; items?: any[] }) =>
    fetchApi<{ success: boolean; order: any }>("/api/orders", {
      method: "POST",
      body: JSON.stringify(data)
    })
};

// Addresses API
export const addressesApi = {
  get: () =>
    fetchApi<{ success: boolean; addresses: any[] }>("/api/addresses"),

  create: (data: {
    name: string;
    phone: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
    type?: string;
    isDefault?: boolean;
  }) =>
    fetchApi<{ success: boolean; address: any }>("/api/addresses", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  update: (id: string, data: any) =>
    fetchApi<{ success: boolean; address: any }>(`/api/addresses/${id}`, {
      method: "PUT",
      body: JSON.stringify(data)
    }),

  delete: (id: string) =>
    fetchApi<{ success: boolean; message: string }>(`/api/addresses/${id}`, {
      method: "DELETE"
    })
};

// Wishlist API
export const wishlistApi = {
  get: () =>
    fetchApi<{ success: boolean; wishlist: any[] }>("/api/wishlist"),

  add: (productId: string) =>
    fetchApi<{ success: boolean; message: string }>("/api/wishlist", {
      method: "POST",
      body: JSON.stringify({ productId })
    }),

  remove: (productId: string) =>
    fetchApi<{ success: boolean; message: string }>(`/api/wishlist?productId=${productId}`, {
      method: "DELETE"
    })
};

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    fetchApi<{ success: boolean; message: string; user: any; token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }),

  signup: (name: string, email: string, password: string) =>
    fetchApi<{ success: boolean; message: string; user: any; token: string }>("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    }),

  logout: () =>
    fetchApi<{ success: boolean; message: string }>("/api/auth/logout", {
      method: "POST"
    }),

  me: () =>
    fetchApi<{ success: boolean; user: any }>("/api/auth/me")
};

// Admin API
export const adminApi = {
  getStats: () =>
    fetchApi<{ success: boolean; stats: any; recentOrders: any[]; lowStockProducts: any[] }>("/api/admin/stats")
};