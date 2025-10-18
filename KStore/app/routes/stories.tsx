import type { Route } from "./+types/stories";
import React from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Stories - KStore" },
    { name: "description", content: "Discover stories and news from KStore" },
  ];
}

export default function Stories() {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-orange-600">Stories</h1>
      <p className="text-gray-600">Coming soon.</p>
    </main>
  );
}


