// src/routes/router.jsx
import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import Loader from "../components/Loader";
import Layout from "../layout/Layout";

// Lazy load pages
const Home = lazy(() => import("../pages/home/Home"));

// Create router with routes
const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/",
                element: (
                    <Suspense fallback={<Loader />}>
                        <Home />
                    </Suspense>
                ),
            },
        ],
    },
    // {
    //   path: "*", // wildcard route for 404
    //   element: (
    //     <Suspense fallback={<Loader />}>
    //       <NotFound />
    //     </Suspense>
    //   ),
    // },
]);

export default router;
