import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SendOtp from "./pages/sendotp";
import VerifyOtp from "./pages/verifyotp";
import Dashboard from "./pages/dashboard";
import ProtectedRoute from "./components/protected";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/send-otp" element={<SendOtp />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
         
      </Routes>
     

    </Router>
  );
}

export default App;
