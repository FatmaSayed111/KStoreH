// Example usage of HomePage component
// This file shows how to import and use the HomePage component in your React Router application

import React from 'react';
import HomePage from './Pages/HomePage';

// Example route component
const HomeRoute = () => {
  return <HomePage />;
};

export default HomeRoute;

// Alternative usage in a React Router route:
/*
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from './Pages/HomePage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  // ... other routes
]);

function App() {
  return <RouterProvider router={router} />;
}
*/

