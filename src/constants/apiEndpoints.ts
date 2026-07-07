export const ApiEndpoints = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    me: '/api/auth/me',
  },
  products: {
    list: '/api/products',
    byId: (id: string) => `/api/products/${id}`,
    search: '/api/products/search',
  },
  cart: {
    get: '/api/cart',
    addItem: '/api/cart/items',
    updateItem: (itemId: string) => `/api/cart/items/${itemId}`,
    removeItem: (itemId: string) => `/api/cart/items/${itemId}`,
    clear: '/api/cart/clear',
  },
  wishlist: {
    get: '/api/wishlist',
    addItem: '/api/wishlist/items',
    removeItem: (itemId: string) => `/api/wishlist/items/${itemId}`,
  },
  orders: {
    list: '/api/orders',
    byId: (id: string) => `/api/orders/${id}`,
    create: '/api/orders',
    cancel: (id: string) => `/api/orders/${id}/cancel`,
  },
  admin: {
    products: {
      list: '/api/admin/products',
      create: '/api/admin/products',
      byId: (id: string) => `/api/admin/products/${id}`,
      update: (id: string) => `/api/admin/products/${id}`,
      delete: (id: string) => `/api/admin/products/${id}`,
      bulkDelete: '/api/admin/products/bulk-delete',
    },
  },
} as const;
