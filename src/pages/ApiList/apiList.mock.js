// TODO: replace with the backend's "list configured APIs" call once it exists.
// passed / total are null when the API has never been run.
export const MOCK_APIS = [
  { id: 1, name: "Create order", method: "POST", path: "/orders", project: "Shop API", table: "orders", passed: 486, total: 500, lastRun: "2 h ago" },
  { id: 2, name: "Get order by id", method: "GET", path: "/orders/:id", project: "Shop API", table: "orders", passed: 120, total: 120, lastRun: "Yesterday" },
  { id: 3, name: "Cancel order", method: "PATCH", path: "/orders/:id/cancel", project: "Shop API", table: "orders", passed: 31, total: 40, lastRun: "3 h ago" },
  { id: 4, name: "Add to cart", method: "POST", path: "/cart/items", project: "Shop API", table: "cart_items", passed: null, total: null, lastRun: null },
  { id: 5, name: "Login", method: "POST", path: "/auth/login", project: "Auth Service", table: "users", passed: 200, total: 200, lastRun: "Today" },
  { id: 6, name: "Refresh token", method: "POST", path: "/auth/refresh", project: "Auth Service", table: "sessions", passed: 171, total: 200, lastRun: "5 h ago" },
  { id: 7, name: "Update stock", method: "PUT", path: "/inventory/:sku", project: "Inventory DB", table: "products", passed: 64, total: 64, lastRun: "2 days ago" },
  { id: 8, name: "Delete product", method: "DELETE", path: "/products/:id", project: "Inventory DB", table: "products", passed: null, total: null, lastRun: null },
];
