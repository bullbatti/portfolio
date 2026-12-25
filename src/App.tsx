import { BrowserRouter, Route, Routes } from "react-router";
import Header from "./components/layout/Header";
import Home from "@/pages/Home";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
            </BrowserRouter>
        </>
    );
}

export default App;
