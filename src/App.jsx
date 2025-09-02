import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Shop from "./pages/Shop";
import Allproducts from "./pages/Shop/Allproducts";
import Mens from "./pages/Shop/Mens";
import Womens from "./pages/Shop/Womens";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "about", element: <About /> },
        {
          path: "shop",
          element: <Shop />,
          children: [
            { index: true, element: <Allproducts /> },
            { path: "mens", element: <Mens /> },
            { path: "womens", element: <Womens /> },
          ],
        },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}