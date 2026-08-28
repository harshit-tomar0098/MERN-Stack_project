import { Link } from "react-router-dom";
import { CiLocationOn } from "react-icons/ci";
import { FiCalendar, FiSmartphone } from "react-icons/fi";
import { useState } from "react";
import ProfileUpdateModal from "../modals/ProfileUpdateModal";

const OwnProfileCard = ({ user }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="rounded-2xl border border-gray-250/20 dark:border-slate-800/80 bg-white dark:bg-slate-900 p-6 md:p-8 transition-colors duration-300">
      {/* Header Container */}
      <div className="flex flex-col md:flex-row md:items-start md:space-x-10">
        {/* Avatar Section */}
        <div className="flex flex-col items-center justify-center flex-shrink-0 mb-6 md:mb-0">
          <div className="relative group cursor-pointer" onClick={handleOpenModal}>
            <img
              className="h-28 w-28 md:h-32 md:w-32 rounded-full object-cover border-2 border-gray-100 dark:border-slate-800 shadow-md group-hover:opacity-85 transition"
              src={user.avatar}
              alt="Profile"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition duration-200">
              <span className="text-[11px] text-white font-bold tracking-wide uppercase">Edit Photo</span>
            </div>
          </div>
        </div>

        {/* Info & Stats Section */}
        <div className="flex-1">
          {/* Username & Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-3 sm:space-y-0 pb-4 border-b border-gray-100 dark:border-slate-800/65">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-slate-100">{user.name}</h2>
            <button
              onClick={handleOpenModal}
              className="px-6 py-1.5 text-xs font-bold rounded-lg border border-gray-200 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/40 text-gray-700 dark:text-slate-200 transition focus:outline-none"
            >
              Edit Profile
            </button>
            <ProfileUpdateModal
              user={user}
              isOpen={isModalOpen}
              onClose={handleCloseModal}
            />
          </div>

          {/* Instagram Stats Row */}
          <div className="flex items-center space-x-8 md:space-x-12 py-4 text-sm md:text-base border-b border-gray-100 dark:border-slate-800/65">
            <div>
              <span className="font-bold text-gray-800 dark:text-slate-100">{user.totalPosts ?? 0}</span>{" "}
              <span className="text-gray-500 dark:text-slate-400">posts</span>
            </div>
            <div>
              <span className="font-bold text-gray-800 dark:text-slate-100">{user.followers?.length ?? 0}</span>{" "}
              <span className="text-gray-500 dark:text-slate-400">followers</span>
            </div>
            <div>
              <span className="font-bold text-gray-800 dark:text-slate-100">{user.following?.length ?? 0}</span>{" "}
              <span className="text-gray-500 dark:text-slate-400">following</span>
            </div>
          </div>

          {/* Bio & Details Area */}
          <div className="mt-4 space-y-2.5 text-sm md:text-md text-gray-700 dark:text-slate-300">
            {user.bio ? (
              <p className="whitespace-pre-line leading-relaxed font-semibold">{user.bio}</p>
            ) : (
              <p className="text-gray-400 dark:text-slate-500 italic">No bio added yet.</p>
            )}

            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-gray-500 dark:text-slate-400 pt-1">
              {user.location && (
                <span className="flex items-center gap-1">
                  <CiLocationOn size={15} className="text-blue-500" />
                  {user.location}
                </span>
              )}
              <span className="flex items-center gap-1">
                <FiCalendar size={13} />
                Joined {user.duration} ago
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interests Section */}
      <div className="mt-6 border-t border-gray-100 dark:border-slate-800 pt-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-3">Interests</h3>
        {user.interests ? (
          <div className="flex flex-wrap gap-2">
            {user.interests.split(",").map((interest, i) => (
              <span
                key={i}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-50 dark:bg-slate-800/40 text-gray-700 dark:text-slate-300 border border-gray-100 dark:border-slate-800"
              >
                {interest.trim()}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-400 dark:text-slate-500 italic">Add interests to let people know more about you.</p>
        )}
      </div>

      {/* Footer Settings Link */}
      <div className="mt-6 border-t border-gray-100 dark:border-slate-800 pt-4 flex items-center justify-center">
        <Link
          className="flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-blue-600 transition"
          to="/devices-locations"
        >
          <FiSmartphone size={13} />
          Manage Devices & Logged-In Locations
        </Link>
      </div>
    </div>
  );
};

export default OwnProfileCard;
