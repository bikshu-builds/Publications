import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Shield, CheckCircle, AlertCircle, Loader2, ArrowLeft } from "lucide-react";

export default function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messageType, setMessageType] = useState("");
  const navigate = useNavigate();

  const verifyOtp = async () => {
    setIsLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const res = await axios.post("http://localhost:5000/api/verifyotp", { otp });
      setMessage(res.data.message);

      if (res.data.token) {
        setToken(res.data.token);
        localStorage.setItem("jwtToken", res.data.token);
        setMessageType("success");

        // Redirect to dashboard
        setTimeout(() => navigate("/dashboard"), 1500);
      } else {
        setMessageType("error");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Error verifying OTP");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") verifyOtp();
  };

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Card */}
        <div className="bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="mb-4 flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Verify Your Code</h1>
            <p className="text-gray-600">Enter the 6-digit code sent to your email</p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                Verification Code
              </label>
              <input
                id="otp"
                type="text"
                placeholder="Enter 6-digit code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                onKeyPress={handleKeyPress}
                maxLength={6}
                className="w-full px-4 py-3 text-center text-2xl font-mono border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900 placeholder-gray-500 tracking-widest"
                disabled={isLoading}
              />
            </div>

            <button
              onClick={verifyOtp}
              disabled={isLoading || !otp}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  <span>Verify Code</span>
                </>
              )}
            </button>
          </div>

          {/* Message Display */}
          {message && (
            <div
              className={`mt-6 p-4 rounded-xl flex items-center space-x-3 ${
                messageType === "success"
                  ? "bg-blue-50 text-blue-800 border border-blue-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              {messageType === "success" ? (
                <CheckCircle className="w-5 h-5 text-blue-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              <p className="text-sm font-medium">{message}</p>
            </div>
          )}

          {/* Resend Option */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              Didn't receive the code?{" "}
              <button className="text-blue-600 hover:text-blue-700 font-medium hover:underline">
                Resend Code
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>The verification code will expire in 10 minutes</p>
        </div>
      </div>
    </div>
  );
}
