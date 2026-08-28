import { useRef, useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import Search from "./Search";
import { memo } from "react";
import { logoutAction } from "../../redux/actions/authActions";
import { IoLogOutOutline } from "react-icons/io5";
import { Transition } from "@headlessui/react";
import { AiOutlineBars } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import Logo from "../../assets/SocialEcho.png";
import { useTheme } from "../../hooks/ThemeContext";
import { Sun, Moon } from "lucide-react";

const Navbar = ({ userData, toggleLeftbar, showLeftbar }) => {
  const dispatch = useDispatch();
  const [loggingOut, setLoggingOut] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const dropdownRef = useRef(null);

  const handleProfileClick = () => {
    setShowDropdown(!showDropdown);
  };

  const logout = async () => {
    setLoggingOut(true);
    await dispatch(logoutAction());
    setLoggingOut(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-20 mb-5 flex justify-center gap-10 border-b border-gray-200/50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md dark:border-slate-900/50 p-3 md:items-center md:justify-between md:px-36 transition-colors duration-300">
      <Link to="/" className="hidden md:flex items-center gap-2.5">
        <img className="w-9 h-9 rounded-xl object-cover shadow-md border border-slate-150/40 dark:border-slate-800/80" src={Logo} alt="Sonder Logo" />
        <span className="text-md font-bold tracking-widest text-gray-800 dark:text-slate-100 uppercase">Sonder</span>
      </Link>

      <button className="inline-block md:hidden text-gray-700 dark:text-slate-200" onClick={toggleLeftbar}>
        {showLeftbar ? <RxCross1 size={20} /> : <AiOutlineBars size={20} />}
      </button>

      <Search />

      <div className="relative flex items-center gap-4 justify-end md:w-44">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-slate-300 transition-colors duration-200"
          aria-label="Toggle Theme"
          type="button"
        >
          {theme === "dark" ? (
            <Sun size={20} className="text-yellow-400 hover:scale-110 transition-transform" />
          ) : (
            <Moon size={20} className="text-slate-700 hover:scale-110 transition-transform" />
          )}
        </button>

        {/* Profile Avatar Button */}
        <button
          type="button"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-200/50 dark:border-slate-800/80 overflow-hidden shadow-sm"
          onClick={handleProfileClick}
        >
          <img
            src={userData.avatar}
            alt="profile"
            className="h-8 w-8 rounded-full object-cover"
          />
        </button>

        <Transition
          show={showDropdown}
          enter="transition ease-out duration-100 transform"
          enterFrom="opacity-0 scale-95"
          enterTo="opacity-100 scale-100"
          leave="transition ease-in duration-75 transform"
          leaveFrom="opacity-100 scale-100"
          leaveTo="opacity-0 scale-95"
        >
          {() => (
            <div
              ref={dropdownRef}
              className="absolute right-0 top-10 mt-2 w-72 origin-top-right rounded-xl bg-white dark:bg-slate-900 border border-gray-200/50 dark:border-slate-800/80 shadow-2xl p-4 z-50 transition-colors duration-300"
              role="menu"
              aria-orientation="vertical"
              aria-labelledby="user-menu"
            >
              <div className="py-1" role="none">
                <div className="flex flex-col items-center">
                  <img
                    src={userData.avatar}
                    alt="profile"
                    className="mb-3 h-16 w-16 rounded-full object-cover border border-gray-150 dark:border-slate-800"
                  />
                  <div className="text-sm font-semibold text-gray-800 dark:text-slate-100 hover:underline">
                    <Link to={`/profile`}>{userData.name}</Link>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{userData.email}</div>
                </div>
                <hr className="my-3 border-gray-200/60 dark:border-slate-800" />
                <div className="flex justify-center">
                  <button
                    type="button"
                    className="block w-full px-4 py-2 text-center text-sm font-semibold rounded-lg text-red-500 hover:bg-red-500/10 dark:hover:bg-red-500/20 hover:cursor-pointer transition-colors"
                    role="menuitem"
                    onClick={logout}
                    disabled={loggingOut}
                  >
                    {loggingOut ? (
                      <div>Logging out...</div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <span>Logout</span>
                        <IoLogOutOutline size={18} />
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </Transition>
      </div>
    </nav>
  );
};

export default memo(Navbar);
