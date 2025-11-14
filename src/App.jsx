import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Employee from "./pages/employee";


import Protected from "./routes/Protected";
import { AuthProvider, useAuth } from "./context/AuthContext";


function RedirectLoggedIn() {
  const { user, loading } = useAuth();

  if (loading) return <div>Checking session...</div>;
  if (user) return <Navigate to="/" replace />;
  return <Login />;
}


function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<RedirectLoggedIn />} />

        <Route
          path="/"
          element={
            <Protected>
              <Home />
            </Protected>
          }
        />

        <Route
          path="/employee"
          element={
            <Protected>
              <Employee />
            </Protected>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
