import { useState, useEffect } from "react";
import { HiOutlineHandThumbUp, HiHandThumbUp } from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  likePostAction,
  unlikePostAction,
} from "../../redux/actions/postActions";

const Like = ({ post }) => {
  const dispatch = useDispatch();
  const { _id, likes } = post;
  const userData = useSelector((state) => state.auth?.userData);

  const [likeState, setLikeState] = useState({
    liked: post.likes.includes(userData._id),
    localLikes: likes.length,
  });

  useEffect(() => {
    setLikeState({
      liked: post.likes.includes(userData._id),
      localLikes: post.likes.length,
    });
  }, [post.likes, userData._id]);

  const toggleLike = async (e) => {
    e.preventDefault();
    const isLiking = !likeState.liked;
    const optimisticLikes = isLiking
      ? likeState.localLikes + 1
      : likeState.localLikes - 1;

    setLikeState({
      liked: isLiking,
      localLikes: optimisticLikes,
    });

    if (isLiking) {
      // High-performance directional confetti from click location
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x, y },
        colors: ["#3b82f6", "#60a5fa", "#93c5fd", "#1d4ed8"],
      });
    }

    try {
      if (likeState.liked) {
        dispatch(unlikePostAction(_id));
      } else {
        dispatch(likePostAction(_id));
      }
    } catch (error) {
      // Revert if error
      setLikeState((prevState) => ({
        ...prevState,
        liked: !prevState.liked,
        localLikes: likeState.localLikes,
      }));
    }
  };

  return (
    <button
      onClick={toggleLike}
      className="flex items-center cursor-pointer gap-1.5 focus:outline-none"
    >
      <motion.div
        whileTap={{ scale: 0.8 }}
        whileHover={{ scale: 1.15 }}
        transition={{ type: "spring", stiffness: 450, damping: 15 }}
        className="flex items-center gap-1.5 text-gray-500 dark:text-slate-400"
      >
        {likeState.liked ? (
          <HiHandThumbUp className="text-2xl text-blue-500 dark:text-blue-400" />
        ) : (
          <HiOutlineHandThumbUp className="text-2xl hover:text-blue-500 dark:hover:text-blue-400 transition-colors" />
        )}
        <span className={`text-sm font-semibold transition-colors ${likeState.liked ? "text-blue-500 dark:text-blue-400" : "text-gray-600 dark:text-slate-300"}`}>
          {likeState.localLikes}
        </span>
      </motion.div>
    </button>
  );
};

export default Like;
