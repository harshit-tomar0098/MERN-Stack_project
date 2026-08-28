import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { signUpAction, clearMessage } from "../redux/actions/authActions";
import { Link } from "react-router-dom";
import ContextAuthModal from "../components/modals/ContextAuthModal";
import { RxCross1 } from "react-icons/rx";
import { motion } from "framer-motion";
import ButtonLoadingSpinner from "../components/loader/ButtonLoadingSpinner";
import Logo from "../assets/SocialEcho.png";
import AnimatedBackground3D from "../components/shared/AnimatedBackground3D";
import { useTheme } from "../hooks/ThemeContext";
import { Sun, Moon } from "lucide-react";

const SignUpNew = () => {
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [avatarError, setAvatarError] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();

  const signUpError = useSelector((state) => state.auth?.signUpError);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);

    if (e.target.value.includes("mod.socialecho.com")) {
      setIsModerator(true);
    } else {
      setIsModerator(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setAvatar(null);
      setAvatarError(null);
      return;
    }
    if (
      file.type !== "image/jpeg" &&
      file.type !== "image/png" &&
      file.type !== "image/jpg"
    ) {
      setAvatar(null);
      setAvatarError("Please upload a valid image file (jpeg, jpg, png)");
    } else if (file.size > 10 * 1024 * 1024) {
      setAvatar(null);
      setAvatarError("Please upload an image file less than 10MB");
    } else {
      setAvatar(file);
      setAvatarError(null);
    }
  };

  const [isConsentGiven, setIsConsentGiven] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModerator, setIsModerator] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingText("Signing up...");
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("avatar", avatar);
    formData.append("role", "general");
    formData.append("isConsentGiven", isConsentGiven.toString());

    const timeout = setTimeout(() => {
      setLoadingText(
        "This is taking longer than usual. Please wait while backend services are getting started."
      );
    }, 5000);

    await dispatch(signUpAction(formData, navigate, isConsentGiven, email));
    setLoading(false);
    setIsConsentGiven(false);
    clearTimeout(timeout);
  };

  const handleClearError = () => {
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

          {signUpError &&
            Array.isArray(signUpError) &&
            signUpError.map((err, i) => (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex items-center rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-500 text-sm backdrop-blur-sm"
                role="alert"
                key={i}
              >
                <span className="ml-2 block sm:inline">{err}</span>
                <button
                  type="button"
                  className="ml-auto font-bold text-red-500 hover:text-red-700"
                  onClick={handleClearError}
                >
                  <RxCross1 className="h-3 w-3" />
                </button>
              </motion.div>
            ))}

          {/* Dynamic sliding tab selection background */}
          <div className="mb-8 flex items-center justify-between relative bg-gray-100/80 dark:bg-slate-950/60 p-1.5 rounded-xl border border-gray-200/50 dark:border-slate-800/80">
            <Link
              to="/signin"
              className="w-1/2 py-2 text-center text-sm font-semibold relative z-10 text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 transition-colors"
            >
              <span>Sign In</span>
            </Link>
            <Link
              to="/signup"
              className="w-1/2 py-2 text-center text-sm font-semibold relative z-10 text-blue-600 dark:text-blue-400"
            >
              <span>Sign Up</span>
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute inset-0 bg-white dark:bg-slate-800 shadow-sm border border-slate-200/10 rounded-lg -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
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
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </span>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={handleNameChange}
                className="block w-full rounded-xl border border-gray-200/80 bg-white/50 px-11 py-3 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-500/20 dark:border-slate-800/80 dark:bg-slate-950/50 dark:text-slate-100 dark:focus:border-blue-500 transition-all"
                placeholder="Username"
                required
                autoComplete="off"
              />
            </div>

            <div className="relative">
              <label
                htmlFor="avatar"
                className="flex cursor-pointer items-center justify-between rounded-xl border-2 border-dashed border-gray-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500/50 bg-white/30 dark:bg-slate-950/30 px-4 py-3 text-center transition-all"
              >
                <div className="flex items-center gap-2">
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
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                  <span className="text-sm text-gray-500 dark:text-slate-400 font-medium">Profile Photo</span>
                </div>
                {avatar && (
                  <span className="text-xs font-semibold text-blue-500 max-w-[150px] truncate">
                    {avatar.name}
                  </span>
                )}
              </label>
              <input
                id="avatar"
                type="file"
                className="hidden"
                name="avatar"
                accept="image/*"
                onChange={handleAvatarChange}
                autoComplete="off"
              />
            </div>

            {avatarError && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-medium text-red-500 text-center"
              >
                {avatarError}
              </motion.p>
            )}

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
                value={email}
                onChange={handleEmailChange}
                type="email"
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
                onChange={handlePasswordChange}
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
                <span>Sign Up</span>
              )}
            </button>

            <div onClick={() => setIsModalOpen(true)} className="mt-5">
              {isConsentGiven && !isModerator ? (
                <motion.p
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-pointer rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-center text-xs font-semibold text-green-600 dark:text-green-400 backdrop-blur-sm"
                >
                  Context-Based Authentication is Enabled
                </motion.p>
              ) : (
                <motion.p
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-pointer rounded-xl border border-gray-200 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800 px-4 py-3 text-center text-xs font-semibold text-gray-600 dark:text-slate-400 backdrop-blur-sm"
                >
                  Context-Based Authentication is Disabled
                </motion.p>
              )}
            </div>

            <div>
              <ContextAuthModal
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                setIsConsentGiven={setIsConsentGiven}
                isModerator={isModerator}
              />
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default SignUpNew;
