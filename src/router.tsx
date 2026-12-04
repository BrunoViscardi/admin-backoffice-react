import { createBrowserRouter } from "react-router-dom";
import Layout from "@/components/layout/AppLayout";
import UsersList from "@/pages/Users/UsersList";
import OrdersList from "./pages/Orders/OrdersList";
import Commissions from "./pages/Commissions/Commissions";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <h1>Dashboard</h1>,
      },
      {
        path: "/users",
        element: <UsersList />,
      },
      {
        path: "/orders",
        element: <OrdersList />,
      },
      {
        path: "/commissions",
        element: <Commissions />,
      },
    ],
  },
]);
