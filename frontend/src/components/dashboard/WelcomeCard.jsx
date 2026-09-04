import { User } from "lucide-react";

function WelcomeCard() {
  return (
    <div className="bg-gradient-to-r from-red-700 via-red-600 to-orange-500 rounded-3xl p-8 text-white shadow-lg">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="mt-3 text-red-100 text-lg">
            Find Government Schemes tailored for you.
          </p>

          <button className="mt-6 bg-white text-red-700 px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition">
            Explore Schemes
          </button>

        </div>

        <div className="hidden lg:flex w-28 h-28 rounded-full bg-white/20 items-center justify-center">
          <User size={60} />
        </div>

      </div>

    </div>
  );
}

export default WelcomeCard;