import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signInAction, clearMessage } from "../redux/actions/authActions";
import { AiFillGithub } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { motion } from "framer-motion";
import ButtonLoadingSpinner from "../components/loader/ButtonLoadingSpinner";
import Logo from "../assets/SocialEcho.png";
import AnimatedBackground3D from "../components/shared/AnimatedBackground3D";
import { useTheme } from "../hooks/ThemeContext";
import { Sun, Moon } from "lucide-react";

const SignIn = () => {
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setLoadingText("Signing in...");
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    const timeout = setTimeout(() => {
      setLoadingText(
        "This is taking longer than usual. Please wait while backend services are getting started."
      );
    }, 5000);
    await dispatch(signInAction(formData, navigate));
    setLoading(false);
    clearTimeout(timeout);
  };

  const signInError = useSelector((state) => state.auth?.signInError);
  const successMessage = useSelector((state) => state.auth?.successMessage);

  const handleClearMessage = () => {
    dispatch(clearMessage());
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-12 px-6">
      {/* 3D background particles */}
      <AnimatedBackground3D />

      {/* Floating Theme Toggle */}
      <div className="absolute top-6 right-6 z-30">
        <button
          onClick={toggleTheme}
          className="p-3 rounded-full bg-white/70 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/80 text-gray-700 dark:text-slate-200 backdrop-blur-md shadow-lg hover:scale-110 active:scale-95 transition-all"
        >
          {theme === "dark" ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-700" />}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-white/80 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl z-10 transition-colors duration-300"
      >
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mx-auto flex justify-center mb-6">
            <img className="h-24 w-24 rounded-2xl object-cover hover:scale-105 transition-transform duration-300 shadow-lg border border-slate-150/40 dark:border-slate-800/60" src={Logo} alt="Sonder Logo" />
          </div>

          {signInError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-500 text-sm backdrop-blur-sm"
              role="alert"
            >
              <div>
                <span className="block sm:inline">{signInError}</span>
              </div>
              <button
                type="button"
                className="font-bold text-red-500 hover:text-red-700"
                onClick={handleClearMessage}
              >
                <RxCross1 className="h-3 w-3" />
              </button>
            </motion.div>
          )}

          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center justify-between rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-green-500 text-sm backdrop-blur-sm"
              role="alert"
            >
              <div>
                <span className="block sm:inline">{successMessage}</span>
              </div>
              <button
                type="button"
                className="font-bold text-green-500 hover:text-green-700"
                onClick={handleClearMessage}
              >
                <RxCross1 className="h-3 w-3" />
              </button>
            </motion.div>
          )}

          {/* Dynamic sliding tab selection background */}
          <div className="mb-8 flex items-center justify-between relative bg-gray-100/80 dark:bg-slate-950/60 p-1.5 rounded-xl border border-gray-200/50 dark:border-slate-800/80">
            <Link
              to="/signin"
              className="w-1/2 py-2 text-center text-sm font-semibold relative z-10 text-blue-600 dark:text-blue-400"
            >
              <span>Sign In</span>
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute inset-0 bg-white dark:bg-slate-800 shadow-sm border border-slate-200/10 rounded-lg -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            </Link>
            <Link
              to="/signup"
              className="w-1/2 py-2 text-center text-sm font-semibold relative z-10 text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-colors"
            >
              <span>Sign Up</span>
            </Link>
          </div>

          <div className="space-y-4">
            <div className="relative flex items-center">
              <span className="absolute left-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-400 dark:text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </span>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full rounded-xl border border-gray-200/80 bg-white/50 px-11 py-3 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-500/20 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-slate-100 dark:focus:border-blue-500 transition-all"
                placeholder="Email address"
                required
                autoComplete="off"
              />
            </div>

            <div className="relative flex items-center">
              <span className="absolute left-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-400 dark:text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </span>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full rounded-xl border border-gray-200/80 bg-white/50 px-11 py-3 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-500/20 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-slate-100 dark:focus:border-blue-500 transition-all"
                placeholder="Password"
                required
                autoComplete="off"
              />
            </div>
          </div>

          <div className="mt-8">
            <button
              disabled={loading}
              type="submit"
              className={`w-full transform rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-700 active:scale-95 focus:outline-none ${
                loading ? "cursor-not-allowed opacity-50" : ""
              }`}
            >
              {loading ? (
                <ButtonLoadingSpinner loadingText={loadingText} />
              ) : (
                "Sign In"
              )}
            </button>
          </div>
        </form>

        <span className="flex items-center justify-center mt-8 py-2 text-xs text-gray-500 dark:text-slate-400 border-t border-gray-100 dark:border-slate-800/50">
          <a
            href="https://github.com/nz-m/SocialEcho"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center hover:text-blue-500 transition-colors"
          >
            <AiFillGithub className="mr-1.5 h-4.5 w-4.5" />
            <span>GitHub</span>
          </a>
          <Link
            to="/admin"
            className="ml-8 flex items-center hover:text-blue-500 transition-colors"
          >
            <MdOutlineAdminPanelSettings className="mr-1.5 h-4.5 w-4.5" />
            <span>Admin Control</span>
          </Link>
        </span>
      </motion.div>
    </section>
  );
};

export default SignIn;
