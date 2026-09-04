import { motion } from "framer-motion";

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-100 flex">

      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-red-700 to-orange-600 text-white p-16 flex-col justify-center">

        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-5xl font-bold"
        >
          Welcome to
          <br />
          PostSahay
        </motion.h1>

        <motion.p
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-xl leading-9 text-red-100"
        >
          Discover Government Schemes,
          check eligibility,
          prepare documents
          and apply easily.
        </motion.p>

        <div className="mt-12">
          <img
            src="https://illustrations.popsy.co/amber/digital-nomad.svg"
            alt="Illustration"
            className="w-full max-w-md"
          />
        </div>

      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-8">
        {children}
      </div>

    </div>
  );
}

export default AuthLayout;