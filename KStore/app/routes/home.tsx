import type { Route } from "./+types/home";
import HomePage from "../Pages/HomePage.jsx";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "KStore - Discover Amazing Products" },
    { name: "description", content: "Shop the latest trends and find great deals on premium products at KStore" },
  ];
}

export default function Home() {
  return <HomePage />;
}
