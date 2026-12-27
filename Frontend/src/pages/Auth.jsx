import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../Services/api.js";
import toast from "react-hot-toast";
import { ListChecks, Eye, EyeOff } from "lucide-react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  // Switch between Login and Register

  const toggleAuth = () => {
    setIsLogin(!isLogin);
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
  };

  // Form submission

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Login

      if (isLogin) {
        const response = await api.post("/api/auth/login", {
          email,
          password,
        });

        if (response.data.success) {
          const token = response.data.token;

          if (!token) {
            return toast.error("Token not received");
          }

          localStorage.setItem("token", token);

          toast.success("Login successful");

          navigate("/dashboard");
        } else {
          toast.error(response.data.message);
        }
      }

      // Registration
      else {
        if (password.length < 8) {
          return toast.error("Password must be at least 8 characters");
        }

        if (password !== confirmPassword) {
          return toast.error("Passwords do not match");
        }

        const response = await api.post("/api/auth/register", {
          name,
          email,
          password,
        });

        if (response.data.success) {
          toast.success("Registration successful");

          toggleAuth();
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left Section */}

      <div
        className="hidden md:flex flex-col justify-between
        bg-slate-900 text-white p-12"
      >
        <div className="flex items-center gap-3">
          <ListChecks size={35} />
          <h1 className="text-2xl font-bold">TaskFlow</h1>
        </div>

        <div>
          <h2 className="text-5xl font-bold leading-tight">
            Organize your work. Achieve more.
          </h2>

          <p className="text-slate-400 mt-5 text-lg">
            Manage your tasks, track your progress and stay focused.
          </p>
        </div>

        <p className="text-slate-400">Your personal productivity workspace.</p>
      </div>

      {/* Right Section */}

      <div
        className="flex items-center justify-center
        bg-slate-50 px-6 py-12"
      >
        <div className="w-full max-w-md">
          {/* Heading */}

          <h2 className="text-3xl font-bold text-slate-900">
            {isLogin ? "Welcome back" : "Create an account"}
          </h2>

          <p className="text-slate-500 mt-2">
            {isLogin
              ? "Sign in to your TaskFlow account."
              : "Get started with TaskFlow today."}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Name */}

            {!isLogin && (
              <div>
                <label className="block mb-2">Full name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full border border-slate-300
                    rounded-lg p-3 bg-white outline-none"
                />
              </div>
            )}

            {/* Email */}

            <div>
              <label className="block mb-2">Email address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-slate-300
                  rounded-lg p-3 bg-white outline-none"
              />
            </div>

            {/* Password */}

            <div>
              <label className="block mb-2">Password</label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border border-slate-300
                    rounded-lg p-3 pr-12 bg-white outline-none"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}

            {!isLogin && (
              <div>
                <label className="block mb-2">Confirm password</label>

                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full border border-slate-300
                    rounded-lg p-3 bg-white outline-none"
                />
              </div>
            )}

            {/* Forgot Password */}

            {isLogin && (
              <div className="text-right">
                <Link to="/forgot-password" className="text-indigo-600 text-sm">
                  Forgot password?
                </Link>
              </div>
            )}

            {/* Submit Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white
                py-3 rounded-lg font-semibold cursor-pointer
                hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign in"
                  : "Create account"}
            </button>
          </form>

          {/* Switch Form */}

          <p className="text-center mt-6 text-slate-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}

            <button
              type="button"
              disabled={loading}
              onClick={toggleAuth}
              className="ml-2 text-indigo-600
                font-semibold cursor-pointer"
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
