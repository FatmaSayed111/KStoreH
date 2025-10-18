import type { Route } from "./+types/signup";
import { useState } from "react";
import { FaEnvelope, FaGoogle } from "react-icons/fa";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign Up - KStore" },
    { name: "description", content: "Create your account on KStore" },
  ];
}

export default function SignUp() {
  const [showForm, setShowForm] = useState(false);

  return (
    <main className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-sm">
        {!showForm ? (
          <>
            <h1 className="text-center text-xl font-semibold text-orange-500 mb-6">
              Sign Up
            </h1>

            <button
              onClick={() => setShowForm(true)}
              className="w-full flex items-center justify-center border border-gray-300 rounded-lg py-2 mb-3 hover:bg-gray-100 transition"
            >
              <FaEnvelope className="mr-2 text-gray-600" />
              <span>Sign up with email</span>
            </button>

            <button className="w-full flex items-center justify-center border border-gray-300 rounded-lg py-2 mb-3 hover:bg-gray-100 transition">
              <FaGoogle className="mr-2 text-red-500" />
              <span>Sign up with Google</span>
            </button>

            <div className="flex items-center my-4">
              <hr className="flex-1 border-gray-300" />
              <span className="mx-2 text-gray-400 text-sm">Or</span>
              <hr className="flex-1 border-gray-300" />
            </div>

            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <a href="/login" className="text-orange-500 font-medium">
                Login →
              </a>
            </p>
          </>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-center text-xl font-semibold text-orange-500">
                Sign Up
              </h1>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ×
              </button>
            </div>

            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Username"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />
              <input
                type="tel"
                placeholder="Phone number"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition"
              >
                Sign Up
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
