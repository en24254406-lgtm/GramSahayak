import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

function Footer() {
  const { t } = useTranslation();
  
  return (
    <>
      {/* Footer */}
      <footer className="bg-gray-950 text-gray-300">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">

            {/* Brand */}
            <div className="lg:col-span-2">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-700 to-orange-500 flex items-center justify-center text-white font-bold text-2xl">
                  📮
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-white">
                    PostSahay
                  </h2>

                  <p className="text-sm text-gray-400">
                    Government Scheme Portal
                  </p>
                </div>

              </div>

              <p className="mt-6 leading-8 text-gray-400">
                PostSahay helps citizens discover Central and State Government
                schemes with eligibility, required documents, benefits and
                official application links in one place.
              </p>

              <div className="flex gap-4 mt-8">

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition"
                >
                  <FaFacebookF size={20} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition"
                >
                  <FaInstagram size={20} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition"
                >
                  <FaXTwitter size={20} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition"
                >
                  <FaLinkedinIn size={20} />
                </a>

              </div>

            </div>

            {/* Quick Links */}
            <div>

              <h3 className="text-xl font-bold text-white mb-6">
                Quick Links
              </h3>

              <div className="flex flex-col gap-4">

                <Link to="/" className="hover:text-red-400 transition">
                  {t("nav.home")}
                </Link>

                <Link to="/schemes" className="hover:text-red-400 transition">
                  {t("nav.schemes")}
                </Link>

                <Link to="/about" className="hover:text-red-400 transition">
                  {t("nav.about")}
                </Link>

                <Link to="/contact" className="hover:text-red-400 transition">
                  {t("nav.contact")}
                </Link>

              </div>

            </div>

            {/* Resources */}
            <div>

              <h3 className="text-xl font-bold text-white mb-6">
                Resources
              </h3>

              <div className="flex flex-col gap-4">

                <Link className="hover:text-red-400 transition">
                  Privacy Policy
                </Link>

                <Link className="hover:text-red-400 transition">
                  Terms & Conditions
                </Link>

                <Link className="hover:text-red-400 transition">
                  Disclaimer
                </Link>

                <Link className="hover:text-red-400 transition">
                  FAQ
                </Link>

                <Link className="hover:text-red-400 transition">
                  Help Center
                </Link>

              </div>

            </div>

            {/* Contact */}
            <div>

              <h3 className="text-xl font-bold text-white mb-6">
                {t("contact.contactInfo")}
              </h3>

              <div className="space-y-5">

                <div className="flex gap-3">

                  <MapPin className="text-red-500" size={20} />

                  <span>
                    Lavel, Khed, Ratnagiri<br></br>Maharashtra, India
                  </span>

                </div>

                <div className="flex gap-3">

                  <Phone className="text-red-500" size={20} />

                  <span>
                    +91 8177899627
                  </span>

                </div>

                <div className="flex gap-3">

                  <Mail className="text-red-500" size={20} />

                  <span>
                    lavelso.mh@indiapost.gov.in
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Footer */}

        <div className="border-t border-gray-800">

          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-500 text-center md:text-left">
              © 2026 PostSahay. All Rights Reserved.<br></br>created by shravanidesai0502@gmail.com
            </p>

            <div className="flex gap-6 text-sm">

              <Link className="hover:text-red-400">
                Privacy
              </Link>

              <Link className="hover:text-red-400">
                Terms
              </Link>

              <Link className="hover:text-red-400">
                Cookies
              </Link>

            </div>

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;
