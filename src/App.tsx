import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";
import "./App.css";
import { MainLayout } from "./components/MainLayout";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { QuestionPage } from "./pages/QuestionPage";
import { AddQuestionPageLazy } from "./pages/AddQuestionPage";
import { EditQuestionPageLazy } from "./pages/EditQuestionPage";
import { AuthProvider } from "./auth/AuthProvider";
import { useAuth } from "./hooks/useAuth";
import { ForbiddenPage } from "./pages/ForbiddenPage";
import { ThemeProvider } from "./theme";

const ProtectedRoutes = () => {
    const location = useLocation();
    const { isAuth } = useAuth();

    return isAuth ? <Outlet /> : <Navigate to={"/forbidden"} state={{ from: location.pathname }} replace />;
};

function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<MainLayout />}>
                            <Route path="/" element={<HomePage />}></Route>
                            <Route path="/forbidden" element={<ForbiddenPage />}></Route>
                            <Route path="/question/:id" element={<QuestionPage />}></Route>

                            <Route element={<ProtectedRoutes />}>
                                <Route path="/addquestion" element={<AddQuestionPageLazy />}></Route>
                                <Route path="/editquestion/:id" element={<EditQuestionPageLazy />}></Route>
                            </Route>

                            <Route path="*" element={<NotFoundPage />}></Route>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
