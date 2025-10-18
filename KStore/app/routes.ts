import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("profile", "routes/profile.tsx"),
  route("signup", "routes/signup.tsx"),
  route("login", "routes/login.tsx"),
  route("cart", "routes/cart.tsx"),
  route("checkout", "routes/checkout.tsx"),
  route("product", "routes/product.tsx"),
  route("product/:id", "routes/product.$id.tsx"),
  route("orders", "routes/orders.tsx"),
  route("stories", "routes/stories.tsx"),
  route("likes", "routes/likes.tsx"),
  route("categories", "routes/categories.tsx"),

] satisfies RouteConfig;
