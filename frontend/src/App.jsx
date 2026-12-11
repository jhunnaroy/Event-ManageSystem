import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import AppRoutes from "./routes/AppRoutes.jsx";
import Footer from "./components/common/Footer.jsx";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 1000 * 60 * 5,
        },
    },
});

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <div className="min-h-screen flex flex-col">
                    <main className="flex-1">
                        <AppRoutes />
                    </main>

                    <Footer />
                </div>

                <Toaster
                    position="top-right"
                    reverseOrder={false}
                    toastOptions={{
                        duration: 3000,
                        style: {
                            borderRadius: "10px",
                            background: "#1f2937",
                            color: "#fff",
                            fontSize: "14px",
                        },
                    }}
                />
            </BrowserRouter>
        </QueryClientProvider>
    );
};

export default App;