"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Toaster, toast } from "sonner";
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  Mail,
  AlertTriangle,
  AlertCircle,
  Building,
  UserCircle,
  CheckCircle,
  ArrowRight,
  LayoutDashboard,
  Info,
  Sparkles,
  Zap,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost/API";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [captchaQuestion, setCaptchaQuestion] = useState("");
  const [correctCaptchaAnswer, setCorrectCaptchaAnswer] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [isCapsLockChecked, setIsCapsLockChecked] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const router = useRouter();

  const passwordRef = useRef(null);
  const identifierRef = useRef(null);
  const hasCheckedAuth = useRef(false);

  // Helper function to set authentication cookie
  const setAuthCookie = (userData) => {
    document.cookie = `auth-token=${JSON.stringify(userData)}; path=/; SameSite=Strict; Secure`;
    document.cookie = `isAuthenticated=true; path=/; SameSite=Strict; Secure`;
  };

  // Helper function to clear authentication cookie
  const clearAuthCookie = () => {
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = 'isAuthenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  };

  useEffect(() => {
    generateCaptcha();

    // Add global keydown listener for caps lock detection
    const handleKeyDown = (e) => {
      if (e.getModifierState && e.getModifierState("CapsLock")) {
        setCapsLockOn(true);
        setIsCapsLockChecked(true);
      }
    };

    const handleKeyUp = (e) => {
      if (e.getModifierState && !e.getModifierState("CapsLock")) {
        setCapsLockOn(false);
        setIsCapsLockChecked(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    setCorrectCaptchaAnswer(num1 + num2);
    setCaptchaQuestion(`${num1} + ${num2} = ?`);
  };

  // Enhanced caps lock detection for specific inputs
  const handleKeyPress = (e) => {
    if (e.getModifierState && e.getModifierState("CapsLock")) {
      setCapsLockOn(true);
      setIsCapsLockChecked(true);
    } else {
      setCapsLockOn(false);
      setIsCapsLockChecked(true);
    }
  };

  const handleCapsLockCheck = (e) => {
    if (e.getModifierState && e.getModifierState("CapsLock")) {
      setCapsLockOn(true);
      setIsCapsLockChecked(true);
    }
  };

  const sanitizeInput = (input) => {
    // Remove potentially dangerous characters but allow email format
    const sanitized = input.replace(/[<>'"();{}]/g, "").trim();

    // If it looks like an email, convert to lowercase
    if (isValidEmail(sanitized)) {
      return sanitized.toLowerCase();
    }

    return sanitized;
  };

  const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  useEffect(() => {
    // Check if user is already logged in
    const checkAuthAndRedirect = () => {
      if (hasCheckedAuth.current) {
        return;
      }

      const userData = localStorage.getItem("user");
      const authCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('isAuthenticated='));

      if (userData && authCookie) {
        try {
          const user = JSON.parse(userData);
          hasCheckedAuth.current = true;

          // Redirect based on role
          switch (user.role.toLowerCase()) {
            case 'admin':
            case 'it_head':
              router.replace("/dashboard/admin");
              break;
            case 'it_staff':
              router.replace("/dashboard/it");
              break;
            case 'employee':
              router.replace("/dashboard/employee");
              break;
            default:
              router.replace("/dashboard");
          }
        } catch (error) {
          console.error("Error parsing user data:", error);
        }
      }
    };

    checkAuthAndRedirect();

    const handleFocus = () => {
      if (!hasCheckedAuth.current) {
        checkAuthAndRedirect();
      }
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous data
    localStorage.removeItem("user");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_name");
    localStorage.removeItem("role");
    localStorage.removeItem("department");
    localStorage.removeItem("employee_id");
    sessionStorage.clear();
    clearAuthCookie();


    // Basic validation
    if (!identifier.trim()) {
      toast.error("Please enter your email or employee ID.");
      return;
    }

    if (!password.trim()) {
      toast.error("Please enter your password.");
      return;
    }

    if (parseInt(captcha) !== correctCaptchaAnswer) {
      toast.error("Incorrect CAPTCHA answer. Please try again.");
      generateCaptcha();
      return;
    }

    if (capsLockOn && isCapsLockChecked) {
      toast.warning("Caps Lock is ON. Check your capitalization.", {
        duration: 3000,
      });
    }

    // For DOLE compliance logging
    const loginAttemptData = {
      identifier: identifier.toLowerCase(),
      timestamp: new Date().toISOString(),
      ip_address: "captured_from_server",
      user_agent: navigator.userAgent,
    };

    try {
      // Try universal login endpoint first
      const loginUrl = `${API_BASE}/login.php?action=login`;
      console.log("Attempting login to:", loginUrl);

      const response = await axios.post(
        loginUrl,
        {
          email: identifier.toLowerCase(),
          password: password,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      console.log("Login response:", response.data);

      if (response.data.success) {
        toast.success("Login successful!");

        // Map role from database to frontend format
        let role = response.data.user?.role || 'employee';
        // Ensure role is lowercase and matches expected format
        if (role === 'it_head') role = 'it_head';
        else if (role === 'it_staff') role = 'it_staff';
        else if (role === 'admin') role = 'admin';
        else role = 'employee';

        const userData = {
          id: response.data.user?.id || Date.now(),
          name: response.data.user?.name || 'User',
          email: response.data.user?.email || identifier.toLowerCase(),
          role: role,
          department: response.data.user?.department || '',
          employee_id: response.data.user?.employee_id || '',
          permissions: response.data.user?.permissions || [],
          last_login: new Date().toISOString()
        };

        // Store user data
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", "session-active");
        setAuthCookie(userData);

        // Show success modal for admin users
        if (userData.role.toLowerCase() === 'admin' || userData.role.toLowerCase() === 'it_head') {
          setLoggedInUser(userData);
          setShowSuccessModal(true);
        }

        // Redirect based on role
        setTimeout(() => {
          switch (userData.role.toLowerCase()) {
            case 'admin':
            case 'it_head':
              router.replace("/dashboard/admin");
              break;
            case 'it_staff':
              router.replace("/dashboard/it");
              break;
            case 'employee':
              router.replace("/dashboard/employee");
              break;
            default:
              router.replace("/dashboard");
          }
        }, 3000);

      } else {
        throw new Error(response.data.error || "Login failed");
      }

    } catch (err) {
      // Safely handle error
      const error = err;
      console.error("Login error details:", error);
      
      // Safely access error response
      let errorResponse = null;
      let errorStatus = null;
      
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error;
        errorResponse = axiosError.response && axiosError.response.data ? axiosError.response.data : null;
        errorStatus = axiosError.response && axiosError.response.status ? axiosError.response.status : null;
      }
      
      if (errorResponse) {
        console.error("Error response:", errorResponse);
      }

      // If universal login fails, try separate endpoints
      const shouldTryFallback = (errorResponse && errorResponse.error === "Invalid action specified") || errorStatus === 404;
      if (shouldTryFallback) {

        console.log("Trying separate login endpoints...");

        // Try admin login
        try {
          const adminUrl = `${API_BASE}/admin.php?action=login`;
          console.log("Trying admin login:", adminUrl);
          const adminResponse = await axios.post(
            adminUrl,
            {
              email: identifier.toLowerCase(),
              password: password,
            },
            {
              headers: { "Content-Type": "application/json" },
              withCredentials: true,
            }
          );

          if (adminResponse.data.success) {
            handleLoginSuccess(adminResponse.data.admin || adminResponse.data, 'admin');
            return;
          }
        } catch (adminError) {
          const adminErrorData = adminError && adminError.response ? adminError.response.data : null;
          console.log("Admin login failed:", adminErrorData);
        }

        // Try user login
        try {
          const userUrl = `${API_BASE}/users.php?action=login`;
          console.log("Trying user login:", userUrl);
          const userResponse = await axios.post(
            userUrl,
            {
              identifier: identifier.toLowerCase(),
              password: password,
            },
            {
              headers: { "Content-Type": "application/json" },
              withCredentials: true,
            }
          );

          if (userResponse.data.success) {
            handleLoginSuccess(userResponse.data.user || userResponse.data, 'user');
            return;
          }
        } catch (userError) {
          const userErrorData = userError && userError.response ? userError.response.data : null;
          console.log("User login failed:", userErrorData);
        }
      }

      // If all login attempts failed
      const errorMessage = (errorResponse && errorResponse.error) ||
        (error && error.message) ||
        "Invalid credentials. Please try again.";

      toast.error(errorMessage);

      // Generate new CAPTCHA for security
      generateCaptcha();
    }
  };

  const handleLoginSuccess = (userData, userType) => {
    toast.success("Login successful!");

    const formattedUserData = {
      id: userData.id || userData.admin_id || Date.now(),
      name: userData.name || 'User',
      email: userData.email || identifier.toLowerCase(),
      role: userData.role || (userType === 'admin' ? 'admin' : 'employee'),
      department: userData.department || '',
      employee_id: userData.employee_id || '',
      permissions: userData.permissions || [],
      last_login: new Date().toISOString()
    };

    // Store user data
    localStorage.setItem("user", JSON.stringify(formattedUserData));
    localStorage.setItem("token", "session-active");
    setAuthCookie(formattedUserData);

    // Show success modal for admin users
    if (formattedUserData.role.toLowerCase() === 'admin' || formattedUserData.role.toLowerCase() === 'it_head') {
      setLoggedInUser(formattedUserData);
      setShowSuccessModal(true);
    }

    // Redirect based on role
    setTimeout(() => {
      switch (formattedUserData.role.toLowerCase()) {
        case 'admin':
        case 'it_head':
          router.replace("/dashboard/admin");
          break;
        case 'it_staff':
          router.replace("/dashboard/it");
          break;
        case 'employee':
          router.replace("/dashboard/employee");
          break;
        default:
          router.replace("/dashboard");
      }
    }, 3000);
  };

  const handleGoToDashboard = () => {
    setShowSuccessModal(false);
    if (loggedInUser) {
      switch (loggedInUser.role.toLowerCase()) {
        case 'admin':
        case 'it_head':
          router.push("/dashboard/admin");
          break;
        case 'it_staff':
          router.push("/dashboard/it");
          break;
        case 'employee':
          router.push("/dashboard/employee");
          break;
        default:
          router.push("/dashboard");
      }
    }
  };

  return (
    <div 
      className="flex items-center justify-center min-h-screen p-4 relative overflow-hidden"
      style={{
        // DOLE Labor Background Image
        // To use your own image: Place it in /public/images/dole-background.jpg and use:
        // backgroundImage: `url('/images/dole-background.jpg')`,
        backgroundImage: `url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Background Overlay - Simple faded transparent overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <Toaster position="top-center" richColors expand={true} />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      {/* Success Modal for Admin */}
      {showSuccessModal && loggedInUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all duration-300 scale-100 border border-gray-200 overflow-hidden">
            {/* Success Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
              <div className="relative z-10 flex items-center justify-center">
                <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm animate-pulse">
                  <CheckCircle className="h-12 w-12" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-center mt-4 relative z-10">
                Login Successful!
              </h2>
              <p className="text-green-100 text-center mt-2 relative z-10">
                Welcome back, {loggedInUser.name}
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Administrator Access
                </h3>
                <p className="text-sm text-gray-600">
                  You have been granted administrative privileges. Access the full dashboard to manage the system.
                </p>
              </div>

              {/* User Info Card */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500">Role</span>
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                    {loggedInUser.role.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500">Department</span>
                  <span className="text-xs text-gray-700 font-medium">
                    {loggedInUser.department || 'N/A'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-500">Employee ID</span>
                  <span className="text-xs text-gray-700 font-medium">
                    {loggedInUser.employee_id || 'N/A'}
                  </span>
                </div>
              </div>

              {/* Dashboard Button */}
              <button
                onClick={handleGoToDashboard}
                className="w-full group relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:from-blue-700 hover:via-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                <div className="relative flex items-center justify-center space-x-3">
                  <LayoutDashboard className="h-5 w-5" />
                  <span className="text-base">Go to Dashboard</span>
                  <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              {/* Auto-redirect notice */}
              <p className="text-xs text-center text-gray-500">
                Redirecting automatically in a few seconds...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Card Layout */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl flex w-full max-w-4xl overflow-hidden border border-white/30 relative z-10">
        {/* Left Section - Brand & Info */}
        <div className="hidden md:flex flex-col justify-center items-start flex-1 p-8 text-white relative overflow-hidden bg-gradient-to-br from-purple-600/20 to-blue-600/20">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-12 grid-rows-12 h-full">
              {Array.from({ length: 144 }).map((_, i) => (
                <div key={i} className="border border-white/10"></div>
              ))}
            </div>
          </div>

          {/* Floating Icons */}
          <div className="absolute top-10 right-10 opacity-20">
            <Zap className="text-white animate-pulse" size={40} />
          </div>
          <div className="absolute bottom-20 left-10 opacity-20">
            <Sparkles className="text-white animate-pulse animation-delay-2000" size={35} />
          </div>

          <div className="relative z-10 w-full">
            <div className="p-3 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md rounded-xl mb-6 inline-block border border-white/30 shadow-lg">
              <Shield className="text-white" size={32} />
            </div>

            <h1 className="text-3xl font-black mb-4 leading-tight text-white drop-shadow-lg">
              Department of<br />
              <span className="text-white drop-shadow-lg">Labor and Employment</span>
            </h1>

            <div className="mb-4">
              <h2 className="text-xl font-bold text-white mb-2 flex items-center drop-shadow-md">
                <span className="mr-2">🚀</span>
                IT Request Portal
              </h2>
              <p className="text-sm text-white leading-relaxed drop-shadow-md">
                Secure login portal for DOLE personnel
              </p>
            </div>  
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="flex-1 bg-white/10 backdrop-blur-xl p-6 md:p-8 border-l border-white/10">
          <div className="text-center mb-6">
            <div className="md:hidden p-3 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md rounded-xl inline-block border border-white/30 mb-3 shadow-lg">
              <Shield className="text-white" size={32} />
            </div>
            <h2 className="text-2xl font-black text-white mb-2 drop-shadow-lg">
              Welcome Back
            </h2>
            <p className="text-white text-sm font-medium drop-shadow-md">
              Sign in to access your dashboard
            </p>
            <div className="mt-1 flex items-center justify-center space-x-2">
              <div className="h-1 w-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
              <div className="h-1 w-1.5 bg-blue-400 rounded-full"></div>
              <div className="h-1 w-1.5 bg-purple-400 rounded-full"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email/Username Field */}
            <div>
              <label className="block text-xs font-semibold text-white mb-1.5 flex items-center drop-shadow-md">
                <Mail className="mr-1.5" size={14} />
                Email Address or Employee ID
              </label>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-300" size={16} />
                  <input
                    ref={identifierRef}
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    onKeyPress={handleKeyPress}
                    onKeyUp={handleCapsLockCheck}
                    className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-white/15 backdrop-blur-sm border-2 border-white/20 focus:border-blue-400 focus:bg-white/20 focus:ring-2 focus:ring-blue-400/20 placeholder-white/60 text-white text-sm font-medium transition-all shadow-lg"
                    placeholder="admin@dole.gov.ph or admin"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-white mb-1.5 flex items-center drop-shadow-md">
                <Lock className="mr-1.5" size={14} />
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300" size={16} />
                  <input
                    ref={passwordRef}
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    onKeyUp={handleCapsLockCheck}
                    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white/15 backdrop-blur-sm border-2 border-white/20 focus:border-purple-400 focus:bg-white/20 focus:ring-2 focus:ring-purple-400/20 placeholder-white/60 text-white text-sm font-medium transition-all shadow-lg"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-300 hover:text-white transition-colors p-1 rounded hover:bg-white/10"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Caps Lock Warning */}
              {capsLockOn && isCapsLockChecked && (
                <div className="flex items-center mt-2 text-xs text-yellow-300 bg-yellow-500/20 px-3 py-1.5 rounded">
                  <AlertTriangle size={12} className="mr-2 flex-shrink-0" />
                  Caps Lock is ON
                </div>
              )}

            </div>

            {/* CAPTCHA */}
            <div>
              <label className="block text-xs font-semibold text-white mb-1.5 drop-shadow-md">
                🔒 Security: <span className="text-white font-bold drop-shadow-md">{captchaQuestion}</span>
              </label>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <input
                  type="text"
                  value={captcha}
                  onChange={(e) => setCaptcha(e.target.value.replace(/\D/g, ''))}
                  className="relative w-full px-3 py-2.5 rounded-lg bg-white/15 backdrop-blur-sm border-2 border-white/20 focus:border-green-400 focus:bg-white/20 focus:ring-2 focus:ring-green-400/20 placeholder-white/60 text-white text-sm font-bold text-center transition-all shadow-lg"
                  placeholder="?"
                  required
                  maxLength={3}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full group relative overflow-hidden py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold rounded-lg transition-all shadow-xl hover:shadow-purple-500/50 active:scale-[0.98] text-sm md:text-base transform hover:scale-[1.01]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative flex items-center justify-center space-x-2">
                <Shield size={18} />
                <span>Login</span>
                <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            {/* Security Notice - Mobile Only */}
            <div className="md:hidden bg-yellow-500/20 border border-yellow-400/30 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-start">
                <AlertCircle
                  className="text-yellow-300 mt-0.5 mr-3 flex-shrink-0"
                  size={16}
                />
                <div className="text-xs text-yellow-100">
                  <p className="font-semibold mb-1">Security Notice:</p>
                  <p>• All login activities are logged for audit purposes</p>
                  <p>• System complies with DOLE Department Orders</p>
                  <p>• Protected under Data Privacy Act of 2012</p>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="pt-4 border-t border-white/20">
              <div className="flex justify-between items-center mb-3">
                <button
                  type="button"
                  onClick={() => {
                    toast.info("Contact IT Support at itsupport@dole.gov.ph for password reset.");
                  }}
                  className="text-xs text-blue-200 hover:text-white transition-all hover:underline font-medium"
                >
                  Forgot Password?
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toast.info("Contact IT Helpdesk: 1349 (DOLE Hotline)");
                  }}
                  className="text-xs text-blue-200 hover:text-white transition-all hover:underline font-medium"
                >
                  Need Help?
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Version Info */}
      <div className="absolute bottom-4 right-4 z-10 px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 text-xs text-white/80 font-medium">
        <span className="text-purple-300">v2.1.0</span> • DOLE IT Ticketing System
      </div>

      {/* Custom Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}} />
    </div>
  );
}