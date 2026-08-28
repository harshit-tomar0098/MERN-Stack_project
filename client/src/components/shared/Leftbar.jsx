import { useMemo, useEffect, memo } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getJoinedCommunitiesAction } from "../../redux/actions/communityActions";
import {
  HiOutlineHome,
  HiOutlineUserCircle,
  HiOutlineRectangleStack,
  HiOutlineTag,
} from "react-icons/hi2";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { GiTeamIdea } from "react-icons/gi";
import { motion } from "framer-motion";

const MotionLink = motion(Link);

const Leftbar = ({ showLeftbar }) => {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth?.userData);
  const joinedCommunities = useSelector(
    (state) => state.community?.joinedCommunities
  );

  useEffect(() => {
    dispatch(getJoinedCommunitiesAction());
  }, [dispatch]);

  const visibleCommunities = useMemo(() => {
    return joinedCommunities?.slice(0, 5);
  }, [joinedCommunities]);

  const communityLinks = useMemo(() => {
    return visibleCommunities?.map((community) => ({
      href: `/community/${community.name}`,
      label: community.name,
    }));
  }, [visibleCommunities]);

  const linkAnimation = {
    whileHover: { x: 4, scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 25 }
  };

  return (
    <div className={`${showLeftbar ? "" : "hidden"} leftbar border-r border-gray-150/40 dark:border-slate-800/80 bg-white/60 dark:bg-slate-950/20 backdrop-blur-md transition-colors duration-300`}>
      <div className="flex flex-col justify-start items-center">
        <div className="flex flex-col items-start gap-4.5 w-full p-5">
          <MotionLink
            className="flex items-center gap-3 text-lg font-medium text-gray-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            to="/home"
            {...linkAnimation}
          >
            <HiOutlineHome className="text-xl" />
            <p>Home</p>
          </MotionLink>
          
          <MotionLink
            className="flex items-center gap-3 text-lg font-medium text-gray-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            to="/profile"
            {...linkAnimation}
          >
            <HiOutlineUserCircle className="text-xl" />
            <p>Profile</p>
          </MotionLink>

          <MotionLink
            className="flex items-center gap-3 text-lg font-medium text-gray-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            to="/saved"
            {...linkAnimation}
          >
            <HiOutlineTag className="text-xl" />
            <p>Saved</p>
          </MotionLink>

          {user && user.role === "general" && (
            <MotionLink
              className="flex items-center gap-3 text-lg font-medium text-gray-700 dark:text-slate-200 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              to="/following"
              {...linkAnimation}
            >
              <HiOutlineRectangleStack className="text-xl" />
              <p>Following</p>
            </MotionLink>
          )}

          <hr className="w-full my-4 border-gray-100 dark:border-slate-800" />

          {communityLinks && communityLinks.length > 0 ? (
            <div className="w-full">
              <div className="flex items-center justify-between">
                <div className="flex gap-2 font-semibold text-gray-700 dark:text-slate-200 items-center">
                  <HiOutlineUserGroup className="text-xl text-gray-400" />
                  Communities
                </div>

                <MotionLink
                  className="flex relative items-center text-sm font-semibold text-blue-500 mr-4"
                  to="/my-communities"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  See all
                  <span className="absolute -top-1.5 -right-4.5 text-white text-[10px] font-bold bg-blue-500 w-4 h-4 rounded-full flex justify-center items-center">
                    {joinedCommunities.length}
                  </span>
                </MotionLink>
              </div>
              <ul className="w-full mt-3.5 space-y-1.5">
                {communityLinks.map((communityLink) => (
                  <li key={communityLink.href}>
                    <MotionLink
                      className="flex items-center text-gray-500 hover:text-blue-500 dark:text-slate-400 dark:hover:text-blue-400 font-medium gap-2 py-1 text-[15px] transition-colors"
                      to={communityLink.href}
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      {communityLink.label}
                    </MotionLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="text-gray-400 text-sm italic">No joined communities yet.</div>
          )}

          {user && user.role === "general" && (
            <div className="md:hidden w-full">
              <hr className="w-full my-4 border-gray-100 dark:border-slate-800" />
              <div className="flex justify-center gap-1.5 items-center">
                <GiTeamIdea className="text-blue-500" />
                <Link to="/communities" className="text-blue-500 font-semibold text-sm hover:underline">
                  Discover new communities
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default memo(Leftbar);
