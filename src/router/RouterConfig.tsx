import { createBrowserRouter, RouterProvider } from "react-router"
import LoginPage from "../pages/auth/LoginPage"
import UserRegister from "../pages/auth/UserRegister"
import PrivacyPolicy from "../pages/static/PrivacyPolicy";
import NotFound, { NotFoundComponent } from "../pages/errors/NotFound";
import AdminLayout from "../pages/layouts/AdminLayout";
import BillCreate from "../pages/billing/BillCreate";
import OrderProvider from "../lib/provider/OrderProvider";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../lib/store/store";
import { useEffect } from "react";
import Cookies from "js-cookie";
import { getLoggedInUser } from "../lib/reducers/AuthReducer";


const router = createBrowserRouter([
  // { path: "/", element: <LoginPage /> },
  { path: "/", Component: LoginPage },
  { path: "/register", Component: UserRegister },

  { path: "/privacy-policy", Component: PrivacyPolicy },

  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <>Admin Dashboard</> },
      {
        path: "billing",
        element: (
          <OrderProvider>
            <BillCreate />
          </OrderProvider>
        ),
      },
      {
        path: "*",
        element: (
          <section className="w-full flex items-center justify-center h-full">
            <NotFoundComponent />
          </section>
        ),
      },
    ],
  },

  // 404
  { path: "*", element: <NotFound /> },
]);



const RouterConfig = () => {
  const dispatch = useDispatch<AppDispatch>()
  
  useEffect(() => {
    const token = Cookies.get("_at_59")
    if(token) {
      dispatch(getLoggedInUser())
    }
  }, [])
  return <RouterProvider router={router} />
}

export default RouterConfig