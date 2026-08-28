import { Fragment, useState, useRef } from "react";
import { Dialog, Transition } from "@headlessui/react";
import {
  getUserAction,
  updateUserAction,
} from "../../redux/actions/userActions";
import { useDispatch } from "react-redux";
import ButtonLoadingSpinner from "../loader/ButtonLoadingSpinner";
import { FiUser, FiMapPin, FiEdit, FiCamera } from "react-icons/fi";

const suggestedInterests = [
  "🎨 Art",
  "📚 Books",
  "💼 Business",
  "🚗 Cars",
  "📖 Comics",
  "🌍 Culture",
  "✏️ Design",
  "🍽️ Food",
  "🎮 Gaming",
  "🎶 Music",
  "🏋️ Fitness",
  "🏞️ Travel",
  "🎯 Sports",
  "🎬 Movies",
  "📺 TV Shows",
  "📷 Photography",
  "💻 Technology",
  "🧘‍♀️ Yoga",
  "🌱 Sustainability",
  "📝 Writing",
];

const ProfileUpdateModal = ({ user, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const [isUpdating, setIsUpdating] = useState(false);
  const [name, setName] = useState(user.name ? user.name : "");
  const [bio, setBio] = useState(user.bio ? user.bio : "");
  const [location, setLocation] = useState(user.location ? user.location : "");
  const [interests, setInterests] = useState(
    user.interests ? user.interests : ""
  );
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user.avatar);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdateProfile = async () => {
    setIsUpdating(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("bio", bio);
    formData.append("location", location);
    formData.append("interests", interests);
    if (avatarFile) {
      formData.append("avatar", avatarFile);
    }

    await dispatch(updateUserAction(user._id, formData));
    await dispatch(getUserAction(user._id));
    
    // Update local storage userData so header avatar/name reflects it instantly
    const profileData = JSON.parse(localStorage.getItem("profile"));
    if (profileData && profileData.user) {
      profileData.user.name = name;
      if (avatarFile) {
        // Fetch fresh user data to get the backend hosted URL
        setTimeout(async () => {
          const freshData = await dispatch(getUserAction(user._id));
          if (freshData && freshData.avatar) {
            profileData.user.avatar = freshData.avatar;
            localStorage.setItem("profile", JSON.stringify(profileData));
          }
        }, 1000);
      }
      localStorage.setItem("profile", JSON.stringify(profileData));
    }

    setIsUpdating(false);
    onClose();
  };

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="fixed inset-0 z-50 overflow-y-auto" onClose={onClose}>
        <div className="flex min-h-screen items-center justify-center px-4 pt-4 text-center sm:block sm:p-0 md:pb-20">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" />
          </Transition.Child>

          <span
            className="hidden sm:inline-block sm:h-screen sm:align-middle"
            aria-hidden="true"
          >
            &#8203;
          </span>

          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <div className="inline-block w-full transform overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 px-4 pb-4 pt-5 text-left align-bottom shadow-2xl transition-all sm:my-8 sm:p-6 sm:align-middle md:max-w-xl">
              <div className="w-full">
                <div className="mt-3 text-center sm:mt-0 sm:text-left">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-bold leading-6 text-gray-900 dark:text-slate-100 border-b border-gray-100 dark:border-slate-800 pb-3"
                  >
                    Edit Profile
                  </Dialog.Title>

                  {/* Avatar Upload Selection Section */}
                  <div className="mt-5 flex flex-col items-center justify-center space-y-3">
                    <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                      <img
                        className="h-24 w-24 rounded-full object-cover border-2 border-blue-500/20 group-hover:opacity-75 transition duration-200"
                        src={avatarPreview}
                        alt="Profile Preview"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition duration-200">
                        <FiCamera className="text-white text-xl" />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-semibold text-blue-500 hover:text-blue-600 transition"
                    >
                      Change Profile Photo
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center space-x-2">
                      <FiUser className="text-gray-400 dark:text-slate-500" />
                      <label className="block text-xs font-semibold text-gray-600 dark:text-slate-400 uppercase tracking-wider">
                        Name
                      </label>
                    </div>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-lg border border-gray-200 dark:border-slate-800 bg-transparent text-gray-800 dark:text-slate-200 p-2.5 text-sm focus:outline-none focus:border-blue-500 transition"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center space-x-2">
                      <FiEdit className="text-gray-400 dark:text-slate-500" />
                      <label className="block text-xs font-semibold text-gray-600 dark:text-slate-400 uppercase tracking-wider">
                        Bio
                      </label>
                    </div>
                    <textarea
                      rows={3}
                      className="mt-1 block w-full rounded-lg border border-gray-200 dark:border-slate-800 bg-transparent text-gray-800 dark:text-slate-200 p-2.5 text-sm focus:outline-none focus:border-blue-500 transition resize-none"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell us about yourself..."
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center space-x-2">
                      <FiMapPin className="text-gray-400 dark:text-slate-500" />
                      <label className="block text-xs font-semibold text-gray-600 dark:text-slate-400 uppercase tracking-wider">
                        Location
                      </label>
                    </div>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-lg border border-gray-200 dark:border-slate-800 bg-transparent text-gray-800 dark:text-slate-200 p-2.5 text-sm focus:outline-none focus:border-blue-500 transition"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center space-x-2">
                      <FiEdit className="text-gray-400 dark:text-slate-500" />
                      <label className="block text-xs font-semibold text-gray-600 dark:text-slate-400 uppercase tracking-wider">
                        Interests (Separated by comma)
                      </label>
                    </div>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-lg border border-gray-200 dark:border-slate-800 bg-transparent text-gray-800 dark:text-slate-200 p-2.5 text-sm focus:outline-none focus:border-blue-500 transition"
                      value={interests}
                      onChange={(e) => {
                        if (e.target.value.length <= 50) {
                          setInterests(e.target.value);
                        }
                      }}
                      maxLength={50}
                    />

                    <div className="mt-3.5 h-20 overflow-y-auto border border-gray-100 dark:border-slate-800/80 rounded-lg p-2 bg-gray-50/50 dark:bg-slate-950/20">
                      <div className="flex flex-wrap gap-1.5">
                        {suggestedInterests.map((interest, index) => (
                          <button
                            key={index}
                            type="button"
                            disabled={isUpdating || interests.length >= 50}
                            className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border border-gray-200/60 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-750 transition"
                            onClick={() =>
                              setInterests(
                                interests === ""
                                  ? interest
                                  : interests + ", " + interest
                              )
                            }
                          >
                            {interest}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-gray-100 dark:border-slate-800 pt-4 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-semibold text-gray-700 dark:text-slate-350 hover:bg-gray-50 dark:hover:bg-slate-800/50 rounded-lg border border-gray-200 dark:border-slate-800 transition"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  disabled={isUpdating}
                  type="button"
                  className={`px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md focus:outline-none transition ${
                    isUpdating
                      ? "cursor-not-allowed bg-blue-400"
                      : "bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-500/50"
                  }`}
                  onClick={handleUpdateProfile}
                >
                  {isUpdating ? (
                    <ButtonLoadingSpinner loadingText={"Saving..."} />
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default ProfileUpdateModal;
