import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { motion } from "framer-motion";
import {
  HiOutlineChatBubbleOvalLeft,
  HiOutlineArchiveBox,
} from "react-icons/hi2";
import DeleteModal from "../modals/DeleteModal";
import Like from "./Like";
import "react-photo-view/dist/react-photo-view.css";
import Tooltip from "../shared/Tooltip";

const postVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18,
    },
  },
};

const Post = ({ post }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = useSelector((state) => state.auth?.userData);

  const { content, fileUrl, fileType, user, community, createdAt, comments } =
    post;

  const [showModal, setShowModal] = useState(false);
  const toggleModal = (value) => {
    setShowModal(value);
  };

  return (
    <motion.div
      variants={postVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="border rounded-2xl bg-white dark:bg-slate-900/40 backdrop-blur-sm border-gray-200/40 dark:border-slate-800/80 p-5 m-3 shadow-sm hover:shadow-lg dark:hover:shadow-slate-950/30 transition-all duration-300 text-gray-800 dark:text-slate-100"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            className="rounded-full overflow-hidden w-12 h-12 object-cover border border-gray-200/50 dark:border-slate-800"
            src={user.avatar}
            alt="user avatar"
            loading="lazy"
          />
          <div className="flex flex-col">
            {userData._id === user._id ? (
              <Link to="/profile" className="font-bold text-base capitalize hover:text-blue-500 transition-colors">
                {user.name}
              </Link>
            ) : (
              <Link
                to={`/user/${user._id}`}
                className="font-bold text-base capitalize hover:text-blue-500 transition-colors"
              >
                {user.name}
              </Link>
            )}
            <Link
              to={`/community/${community.name}`}
              className="text-xs text-gray-500 dark:text-slate-400 hover:text-blue-500 transition-colors mt-0.5"
            >
              {community.name}
            </Link>
          </div>
        </div>
        <p className="text-xs text-gray-400 dark:text-slate-500">{createdAt}</p>
      </div>
      <div>
        <p
          onClick={() => {
            navigate(`/post/${post._id}`, {
              state: { from: location.pathname },
            });
          }}
          className="my-4 cursor-pointer break-words text-sm leading-relaxed text-gray-700 dark:text-slate-200 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          {content}
        </p>
        <div className="mt-4 overflow-hidden rounded-xl">
          {fileUrl && fileType === "image" ? (
            <PhotoProvider
              overlayRender={() => (
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-20 text-white px-4 py-3 backdrop-blur-md">
                  <p className="text-xs font-semibold">{user.name}</p>
                  <p className="text-[10px] text-gray-300 mt-0.5">{community.name} • {createdAt}</p>
                </div>
              )}
            >
              <PhotoView src={fileUrl}>
                <div className="w-full aspect-w-1 aspect-h-1 overflow-hidden">
                  <img
                    src={fileUrl}
                    alt={content}
                    loading="lazy"
                    className="cursor-pointer object-cover w-full hover:scale-[1.02] transition-transform duration-500 rounded-xl"
                  />
                </div>
              </PhotoView>
            </PhotoProvider>
          ) : (
            fileUrl && (
              <div className="w-full aspect-w-16 aspect-h-9">
                <video
                  className="block mx-auto rounded-xl focus:outline-none w-full"
                  src={fileUrl}
                  controls
                />
              </div>
            )
          )}
        </div>
      </div>
      <div className="flex items-center justify-between mt-5 pt-3 border-t border-gray-100 dark:border-slate-800/40">
        <div className="flex items-center gap-5">
          <Like post={post} />

          <button
            className="flex items-center text-gray-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            onClick={() => {
              navigate(`/post/${post._id}`, {
                state: { from: location.pathname },
              });
            }}
          >
            <HiOutlineChatBubbleOvalLeft className="text-2xl mr-1.5" />
            <span className="text-sm font-semibold">{comments.length}</span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          {userData?._id === post.user._id && (
            <Tooltip text="Delete post">
              <button
                onClick={() => toggleModal(true)}
                className="text-red-500 hover:text-red-600 transition-colors text-2xl focus:outline-none"
              >
                <HiOutlineArchiveBox />
              </button>
            </Tooltip>
          )}
        </div>
      </div>

      {showModal && (
        <DeleteModal
          showModal={showModal}
          postId={post._id}
          onClose={() => toggleModal(false)}
          prevPath={location.pathname}
        />
      )}
    </motion.div>
  );
};

export default Post;
