import { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getNotJoinedCommunitiesAction } from "../../redux/actions/communityActions";
import {
  getPublicUsersAction,
  followUserAndFetchData,
} from "../../redux/actions/userActions";
import { Link, useLocation, useNavigate } from "react-router-dom";
import JoinModal from "../modals/JoinModal";
import { BsPersonPlusFill } from "react-icons/bs";
import { IoIosPeople, IoMdPeople } from "react-icons/io";
import placeholder from "../../assets/placeholder.png";
import { motion } from "framer-motion";

const MotionLi = motion.li;

const Rightbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [joinModalVisibility, setJoinModalVisibility] = useState({});
  const [notJoinedCommunitiesFetched, setNotJoinedCommunitiesFetched] =
    useState(false);
  const [publicUsersFetched, setPublicUsersFetched] = useState(false);

  const currentUser = useSelector((state) => state.auth?.userData);
  const recommendedUsers = useSelector((state) => state.user?.publicUsers);

  useEffect(() => {
    const fetchData = async () => {
      await dispatch(getNotJoinedCommunitiesAction());
      setNotJoinedCommunitiesFetched(true);
      await dispatch(getPublicUsersAction());
    };

    fetchData().then(() => {
      setPublicUsersFetched(true);
    });
  }, [dispatch]);

  const notJoinedCommunities = useSelector(
    (state) => state.community?.notJoinedCommunities
  );

  const [visibleCommunities, remainingCount] = useMemo(() => {
    const visibleCommunities = notJoinedCommunities?.slice(0, 4) || [];
    const remainingCount = Math.max((notJoinedCommunities?.length || 0) - 4, 0);
    return [visibleCommunities, remainingCount];
  }, [notJoinedCommunities]);

  const [followLoading, setFollowLoadingState] = useState({});

  const followUserHandler = useCallback(
    async (toFollowId) => {
      setFollowLoadingState((prevState) => ({
        ...prevState,
        [toFollowId]: true,
      }));

      await dispatch(followUserAndFetchData(toFollowId, currentUser));

      setFollowLoadingState((prevState) => ({
        ...prevState,
        [toFollowId]: false,
      }));

      navigate(`/user/${toFollowId}`);
    },
    [dispatch, currentUser, navigate]
  );

  const toggleJoinModal = useCallback((communityId, visible) => {
    setJoinModalVisibility((prev) => ({
      ...prev,
      [communityId]: visible,
    }));
  }, []);

  const currentLocation = useLocation().pathname;

  const listItemAnimation = {
    whileHover: { y: -2, scale: 1.01 },
    transition: { type: "spring", stiffness: 400, damping: 25 }
  };

  return (
    <div className="hidden rightbar overflow-auto border-l border-gray-150/40 dark:border-slate-800/80 bg-white/60 dark:bg-slate-950/20 backdrop-blur-md transition-colors duration-300 p-5 space-y-6">
      {currentLocation !== "/communities" && (
        <div>
          <div className="flex items-center justify-between mb-4.5">
            <h5 className="font-bold text-xs uppercase tracking-wider text-gray-400 dark:text-slate-500">Suggested Communities</h5>
            {remainingCount > 0 && (
              <Link
                className="flex relative items-center text-xs font-semibold text-blue-500 mr-4"
                to="/communities"
              >
                See all
                <span className="absolute -top-1.5 -right-4.5 text-white text-[10px] font-bold bg-blue-500 w-4 h-4 rounded-full flex justify-center items-center">
                  {remainingCount}
                </span>
              </Link>
            )}
          </div>

          {notJoinedCommunitiesFetched && visibleCommunities.length === 0 && (
            <div className="text-center italic text-xs text-gray-400 dark:text-slate-500 py-3">
              No new communities to join.
            </div>
          )}
          
          <ul className="flex flex-col gap-3">
            {visibleCommunities?.map((community) => (
              <MotionLi
                key={community._id}
                className="flex items-center justify-between bg-white dark:bg-slate-900 border border-gray-150/25 dark:border-slate-800/60 p-2.5 rounded-xl shadow-sm"
                {...listItemAnimation}
              >
                <div className="flex items-center min-w-0 mr-2">
                  <img
                    src={community.banner || placeholder}
                    className="h-8.5 w-8.5 rounded-lg mr-3 object-cover border border-gray-100 dark:border-slate-800 flex-shrink-0"
                    alt="community"
                  />
                  <div className="text-sm font-semibold flex flex-col min-w-0 text-gray-800 dark:text-slate-200">
                    <p className="line-clamp-1"> {community.name}</p>
                    <p className="text-[10px] text-gray-400 dark:text-slate-500 flex items-center gap-1.5 font-medium mt-0.5">
                      <IoMdPeople size={12} />
                      {community.members.length} member(s)
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => toggleJoinModal(community._id, true)}
                  className="text-blue-500 dark:text-blue-400 border border-blue-500/35 hover:bg-blue-500 hover:text-white rounded-lg py-1 px-2.5 text-xs font-bold transition-all flex items-center gap-1 flex-shrink-0"
                >
                  <IoIosPeople size={14} />
                  Join
                </button>
                <JoinModal
                  show={joinModalVisibility[community._id] || false}
                  onClose={() => toggleJoinModal(community._id, false)}
                  community={community}
                />
              </MotionLi>
            ))}
          </ul>
        </div>
      )}

      {currentLocation !== "/communities" && <hr className="border-gray-100 dark:border-slate-800" />}
      
      <div>
        <h5 className="mb-4.5 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">Suggested Users</h5>

        {publicUsersFetched && recommendedUsers?.length === 0 && (
          <div className="text-center italic text-xs text-gray-400 dark:text-slate-500 py-3">
            No users to follow.
          </div>
        )}
        
        <ul className="flex flex-col gap-3">
          {recommendedUsers?.length > 0 &&
            recommendedUsers.map((user) => (
              <MotionLi
                key={user._id}
                className="flex justify-between items-center bg-white dark:bg-slate-900 border border-gray-150/25 dark:border-slate-800/60 p-2.5 rounded-xl shadow-sm"
                {...listItemAnimation}
              >
                <div className="flex items-center min-w-0 mr-2">
                  <img
                    className="h-8 w-8 rounded-full flex-shrink-0 object-cover border border-gray-100 dark:border-slate-800"
                    src={user.avatar}
                    alt={user.name}
                  />
                  <div className="ml-3 min-w-0">
                    <Link
                      to={`/user/${user._id}`}
                      className="font-semibold text-sm text-gray-800 dark:text-slate-200 line-clamp-1 hover:text-blue-500 transition"
                    >
                      {user.name}
                    </Link>
                    <div className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5">
                      Followers: {user.followerCount}
                    </div>
                  </div>
                </div>
                <button
                  disabled={followLoading[user._id]}
                  onClick={() => followUserHandler(user._id)}
                  className="text-blue-500 dark:text-blue-400 border border-blue-500/35 hover:bg-blue-500 hover:text-white rounded-lg py-1 px-2.5 text-xs font-bold transition-all flex items-center gap-1 flex-shrink-0"
                >
                  {followLoading[user._id] ? (
                    <span className="text-[10px] font-semibold text-blue-500 dark:text-blue-400">Wait</span>
                  ) : (
                    <>
                      <BsPersonPlusFill />
                      Follow
                    </>
                  )}
                </button>
              </MotionLi>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default Rightbar;
