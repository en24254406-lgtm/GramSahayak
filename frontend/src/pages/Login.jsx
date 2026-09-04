import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, adminLogin,} from "../api/authApi";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("user");
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    let response;

    if (role === "admin") {
      response = await adminLogin({
        email,
        password,
      });
    } else {
      response = await loginUser({
        email,
        password,
      });
    }

    localStorage.setItem(
      "token",
      response.data.access_token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    if (response.data.user.role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/dashboard");
    }

  } catch (error) {
    alert(
      error.response?.data?.detail ||
      "Login Failed"
    );
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-700 via-red-600 to-orange-500 flex items-center justify-center p-8">

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-2"
      >

        {/* Left Side */}

        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-red-800 to-orange-600 text-white p-14">

          <h1 className="text-5xl font-bold">
            🇮🇳 PostSahay
          </h1>

          <p className="mt-6 text-xl text-red-100 leading-9">
            Government Scheme Assistance Portal
          </p>

          <div className="mt-12 space-y-5 text-lg">

            <p>✔ Search Government Schemes</p>

            <p>✔ AI Based Recommendations</p>

            <p>✔ Marathi & English Support</p>

            <p>✔ Secure Digital Platform</p>

          </div>

        </div>

        {/* Right Side */}

        <div className="p-12">

          <h2 className="text-4xl font-bold text-gray-800">
            Welcome Back
          </h2>

          <p className="text-gray-500 mt-2">
            Login to continue
          </p>

          {/* User/Admin Toggle */}

          <div className="bg-gray-100 rounded-xl p-1 flex mt-10">

            <button
              onClick={() => setRole("user")}
              className={`w-1/2 py-3 rounded-xl font-semibold transition ${
                role === "user"
                  ? "bg-red-700 text-white"
                  : "text-gray-700"
              }`}
            >
              <div className="flex justify-center gap-2">
                <User size={20} />
                User
              </div>
            </button>

            <button
              onClick={() => setRole("admin")}
              className={`w-1/2 py-3 rounded-xl font-semibold transition ${
                role === "admin"
                  ? "bg-red-700 text-white"
                  : "text-gray-700"
              }`}
            >
              <div className="flex justify-center gap-2">
                <Shield size={20} />
                Admin
              </div>
            </button>

          </div>

          <form
            onSubmit={handleLogin}
            className="mt-10 space-y-6"
          >

            {/* Email */}

            <div>

              <label className="font-semibold">
                Email
              </label>

              <div className="border rounded-xl mt-2 flex items-center px-4">

                <Mail className="text-gray-400" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  className="w-full p-4 outline-none"
                  placeholder="Enter Email"
                />

              </div>

            </div>

            {/* Password */}

            <div>

              <label className="font-semibold">
                Password
              </label>

              <div className="border rounded-xl mt-2 flex items-center px-4">

                <Lock className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  className="w-full p-4 outline-none"
                  placeholder="Password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff />
                  ) : (
                    <Eye />
                  )}
                </button>

              </div>

            </div>

            <div className="flex justify-between text-sm">

              <label className="flex gap-2">

                <input type="checkbox" />

                Remember Me

              </label>

              <button
                type="button"
                className="text-red-700"
              >
                Forgot Password?
              </button>

            </div>

            <button
              className="w-full py-4 rounded-xl bg-gradient-to-r from-red-700 to-orange-600 text-white text-lg font-semibold hover:shadow-xl transition"
            >
              {role === "admin"
                ? "Admin Login"
                : "User Login"}
            </button>

          </form>

          <p className="text-center mt-8">

            Don't have an account?

            <Link
              to="/signup"
              className="text-red-700 font-semibold ml-2"
            >
              Sign Up
            </Link>

          </p>

        </div>

      </motion.div>

    </div>
  );
}

export default Login;