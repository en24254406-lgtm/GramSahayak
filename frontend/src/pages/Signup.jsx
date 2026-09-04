import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { registerUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  MapPin,
} from "lucide-react";
import AuthLayout from "../components/AuthLayout";

function Signup() {
  const navigate = useNavigate();
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [district, setDistrict] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const handleSignup = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await registerUser({
      full_name: fullName,
      email,
      mobile,
      password,
    });

    alert(response.data.message);

    navigate("/login");
  } catch (error) {
    alert(error.response?.data?.detail || "Registration failed");
  }
};

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-10"
      >
        <h2 className="text-4xl font-bold text-gray-900">
          Create Your Account
        </h2>

        <p className="mt-3 text-gray-500">
          Join PostSahay to discover government schemes.
        </p>

        <form onSubmit={handleSignup} className="mt-10 grid md:grid-cols-2 gap-6">

          {/* Full Name */}
          <div>
            <label className="font-medium">Full Name</label>

            <div className="mt-2 flex items-center border rounded-xl px-4">
              <User size={18} className="text-gray-400" />

              <input
                type="text"
                placeholder="Enter name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-4 outline-none"
                required
              />
            </div>
          </div>

          {/* Mobile */}
          <div>
            <label className="font-medium">Mobile</label>

            <div className="mt-2 flex items-center border rounded-xl px-4">
              <Phone size={18} className="text-gray-400" />

              <input
                type="tel"
                placeholder="9876543210"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full p-4 outline-none"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="font-medium">Email</label>

            <div className="mt-2 flex items-center border rounded-xl px-4">
              <Mail size={18} className="text-gray-400" />

              <input
                type="email"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 outline-none"
                required
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="font-medium">Role</label>

            <select className="mt-2 w-full border rounded-xl p-4 outline-none">
              <option>Citizen</option>
              <option>Gram Panchayat Sevak</option>
            </select>
          </div>

          {/* State */}
          <div>
            <label className="font-medium">State</label>

            <div className="mt-2 flex items-center border rounded-xl px-4">
              <MapPin size={18} className="text-gray-400" />

              <select value={state} onChange={(e) => setState(e.target.value)} className="w-full p-4 outline-none">
                <option>Maharashtra</option>
                <option>Goa</option>
                <option>Karnataka</option>
              </select>
            </div>
          </div>

          {/* District */}
          <div>
            <label className="font-medium">District</label>

            <input
              type="text"
              placeholder="Kolhapur"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="mt-2 w-full border rounded-xl p-4 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="font-medium">Password</label>

            <div className="mt-2 flex items-center border rounded-xl px-4">
              <Lock size={18} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full p-4 outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="font-medium">Confirm Password</label>

            <div className="mt-2 flex items-center border rounded-xl px-4">
              <Lock size={18} className="text-gray-400" />

              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                className="w-full p-4 outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="md:col-span-2">
           <button type="submit"
            className="w-full py-4 rounded-xl bg-linear-to-r from-red-700 to-orange-600 text-white font-semibold">
            <UserPlus size={20} />
              Create Account
            </button>
          </div>

          {/* Login */}
          <div className="md:col-span-2 text-center">
            Already have an account?

            <Link
              to="/login"
              className="ml-2 text-red-700 font-semibold"
            >
              Login
            </Link>
          </div>

        </form>
      </motion.div>
    </AuthLayout>
  );
}

export default Signup;