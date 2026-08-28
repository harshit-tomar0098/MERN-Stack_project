import { Fragment, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  getPublicUserAction,
  getPublicUsersAction,
  unfollowUserAction,
  followUserAction,
} from "../redux/actions/userActions";
import PublicPost from "../components/profile/PublicPost";
import { CiLocationOn } from "react-icons/ci";
import { FiUsers, FiLock, FiCalendar } from "react-icons/fi";
import CommonLoading from "../components/loader/CommonLoading";

const PublicProfile = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [followLoading, setFollowLoading] = useState(false);
  const [unfollowLoading, setUnfollowLoading] = useState(false);

  const userData = useSelector((state) => state.auth?.userData);
  const userProfile = useSelector((state) => state.user?.publicUserProfile);
  const isUserFollowing = useSelector((state) => state.user?.isFollowing);
  const isModerator = useSelector(
    (state) => state.auth?.userData?.role === "moderator"
  );

  const publicUserId = location.pathname.split("/")[2];

  useEffect(() => {
    dispatch(getPublicUserAction(publicUserId));
  }, [dispatch, isUserFollowing, publicUserId]);

  useEffect(() => {
    if (publicUserId === userData?._id) {
      navigate("/profile", { replace: true });
    }
  }, [publicUserId, userData, navigate]);

  const handleUnfollow = async (publicUserId) => {
    setUnfollowLoading(true);
    await dispatch(unfollowUserAction(publicUserId));
    await dispatch(getPublicUsersAction());
    setUnfollowLoading(false);
  };

  const handleFollow = async (publicUserId) => {
    setFollowLoading(true);
    await dispatch(followUserAction(publicUserId));
    await dispatch(getPublicUsersAction());
    setFollowLoading(false);
  };

  if (!userProfile) {
    return (
      <div className="col-span-2 flex items-center justify-center h-screen">
        <CommonLoading />
      </div>
    );
  }

  const {
    name,
    avatar,
    location: userLocation,
    bio,
    role,
    interests,
    totalPosts,
    joinedOn,
    totalFollowers,
    totalFollowing,
    isFollowing,
    followingSince,
    commonCommunities,
  } = userProfile;

  return (
    <div className="main-section max-w-4xl mx-auto pb-10">
      {/* Instagram Header Container */}
      <div className="rounded-2xl border border-gray-250/20 dark:border-slate-800/80 bg-white dark:bg-slate-900 p-6 md:p-8 transition-colors duration-300">
        <div className="flex flex-col md:flex-row md:items-start md:space-x-10">
          
          {/* Avatar Section */}
          <div className="flex flex-col items-center justify-center flex-shrink-0 mb-6 md:mb-0">
            <img
              className="h-28 w-28 md:h-32 md:w-32 rounded-full object-cover border-2 border-gray-100 dark:border-slate-800 shadow-md"
              src={avatar}
              alt="Profile"
              loading="lazy"
            />
          </div>

          {/* Info & Stats Section */}
          <div className="flex-1 w-full">
            {/* Username & Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-3 sm:space-y-0 pb-4 border-b border-gray-100 dark:border-slate-800/65">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-slate-100">{name}</h2>
              
              {role === "moderator" ? (
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-sky-100 dark:bg-sky-950/40 text-sky-700 dark:text-sky-400">
                  Moderator
                </span>
              ) : isFollowing ? (
                <button
                  onClick={() => handleUnfollow(publicUserId)}
                  disabled={unfollowLoading}
                  className="px-6 py-1.5 text-xs font-bold rounded-lg border border-red-200 dark:border-red-950/40 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 transition focus:outline-none"
                >
                  {unfollowLoading ? "Unfollowing..." : "Following"}
                </button>
              ) : (
                !isModerator && (
                  <button
                    onClick={() => handleFollow(publicUserId)}
                    disabled={followLoading}
                    className="px-6 py-1.5 text-xs font-bold rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition focus:outline-none shadow-md"
                  >
                    {followLoading ? "Following..." : "Follow"}
                  </button>
                )
              )}
            </div>

            {/* Instagram Stats Row */}
            <div className="flex items-center space-x-8 md:space-x-12 py-4 text-sm md:text-base border-b border-gray-100 dark:border-slate-800/65">
              <div>
                <span className="font-bold text-gray-800 dark:text-slate-100">{totalPosts ?? 0}</span>{" "}
                <span className="text-gray-500 dark:text-slate-400">posts</span>
              </div>
              <div>
                <span className="font-bold text-gray-800 dark:text-slate-100">{totalFollowers ?? 0}</span>{" "}
                <span className="text-gray-500 dark:text-slate-400">followers</span>
              </div>
              <div>
                <span className="font-bold text-gray-800 dark:text-slate-100">{totalFollowing ?? 0}</span>{" "}
                <span className="text-gray-500 dark:text-slate-400">following</span>
              </div>
            </div>

            {/* Bio & Details Area */}
            <div className="mt-4 space-y-2.5 text-sm md:text-md text-gray-700 dark:text-slate-300">
              {bio ? (
                <p className="whitespace-pre-line leading-relaxed font-semibold">{bio}</p>
              ) : (
                <p className="text-gray-450 dark:text-slate-500 italic">No bio description added.</p>
              )}

              <div className="flex flex-col gap-y-1.5 text-xs text-gray-500 dark:text-slate-400 pt-1">
                <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                  {userLocation && userLocation !== "N/A" && (
                    <span className="flex items-center gap-1">
                      <CiLocationOn size={15} className="text-blue-500" />
                      {userLocation}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <FiCalendar size={13} />
                    Joined {joinedOn}
                  </span>
                </div>

                {isFollowing && followingSince && (
                  <p className="text-blue-500/90 dark:text-blue-400/90 font-medium">
                    You are following {name} since {followingSince}
                  </p>
                )}
                
                {/* Common/Mutual communities */}
                {commonCommunities?.length > 0 && (
                  <p className="flex items-center gap-1.5 mt-0.5">
                    <FiUsers size={13} className="text-emerald-500" />
                    <span>
                      Mutual Communities:{" "}
                      {commonCommunities.slice(0, 2).map((c, idx) => (
                        <Fragment key={c._id}>
                          {idx > 0 && ", "}
                          <Link to={`/community/${c.name}`} className="font-bold text-blue-500 hover:underline">
                            {c.name}
                          </Link>
                        </Fragment>
                      ))}
                      {commonCommunities.length > 2 && ` and ${commonCommunities.length - 2} other(s)`}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Interests Section */}
        <div className="mt-6 border-t border-gray-100 dark:border-slate-800 pt-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-3">Interests</h3>
          {interests ? (
            <div className="flex flex-wrap gap-2">
              {interests.split(",").map((interest, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gray-50 dark:bg-slate-800/40 text-gray-700 dark:text-slate-300 border border-gray-100 dark:border-slate-800"
                >
                  {interest.trim()}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400 dark:text-slate-500 italic">User has not added any interests.</p>
          )}
        </div>
      </div>

      {/* Posts Section */}
      {isFollowing || role === "moderator" || publicUserId === userData?._id ? (
        <PublicPost publicUserId={publicUserId} />
      ) : (
        /* Private Profile Screen */
        <div className="mt-6 rounded-2xl border border-gray-250/20 dark:border-slate-800/80 bg-white dark:bg-slate-900 p-12 text-center flex flex-col items-center justify-center space-y-4">
          <div className="h-14 w-14 rounded-full border-2 border-gray-300 dark:border-slate-700 flex items-center justify-center text-gray-400 dark:text-slate-500">
            <FiLock size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-slate-200">This Account is Private</h3>
            <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
              Follow this user to see their posts and shared updates.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PublicProfile;
