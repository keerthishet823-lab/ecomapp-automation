export const Routes = {
  home: '/',
  login: '/login',
  register: '/register',
  catalog: '/products',
  productDetails: (id: string) => `/products/${id}`,
  cart: '/cart',
  wishlist: '/wishlist',
  checkout: '/checkout',
  orderHistory: '/orders',
  orderDetails: (id: string) => `/orders/${id}`,
  admin: {
    root: '/admin',
    products: '/admin/products',
    productCreate: '/admin/products/new',
    productEdit: (id: string) => `/admin/products/${id}/edit`,
  },
} as const;
