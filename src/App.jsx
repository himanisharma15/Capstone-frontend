import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { DoctorSelectionProvider } from "./context/DoctorSelectionContext";
import { BookingProvider } from "./context/BookingContext";
import { ToastProvider } from "./context/ToastContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppShell from "./components/AppShell";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import Book from "./pages/Book";
import Appointments from "./pages/Appointments";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <DoctorSelectionProvider>
          <BookingProvider>
            <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />

              <Route
                element={
                  <ProtectedRoute>
                    <AppShell />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="/search" element={<Search />} />
                <Route path="/book" element={<Book />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/profile" element={<Profile />} />
              </Route>
            </Routes>
            </BrowserRouter>
          </BookingProvider>
        </DoctorSelectionProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
