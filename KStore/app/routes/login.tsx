import type { Route } from "./+types/login";
import { FaGoogle, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login - KStore" },
    { name: "description", content: "Log in to your KStore account" },
  ];
}

export default function Login() {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center text-orange-600">
        Welcome Back
      </h1>

      <form className="max-w-md mx-auto bg-white shadow-md rounded-2xl p-6 space-y-4">
        <input
          type="email"
          placeholder="Email Address"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition"
        >
          Log In
        </button>

        <p className="text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-orange-500 hover:underline">
            Sign up here
          </Link>
        </p>
      </form>
    </main>
  );
}
