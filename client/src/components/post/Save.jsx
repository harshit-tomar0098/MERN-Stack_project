import { useEffect, useState, memo } from "react";
import {
  HiOutlineArchiveBoxArrowDown,
  HiOutlineArchiveBoxXMark,
} from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  savePostAction,
  unsavePostAction,
  getSavedPostsAction,
  increaseSavedByCount,
  decreaseSavedByCount,
} from "../../redux/actions/postActions";

const Save = ({ postId }) => {
  const dispatch = useDispatch();

  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const savedPosts = useSelector((state) => state.posts?.savedPosts);
  const savedPostsIds = savedPosts.map((post) => post._id);

  useEffect(() => {
    dispatch(getSavedPostsAction());
  }, [dispatch]);

  useEffect(() => {
    if (savedPostsIds.includes(postId)) {
      setSaved(true);
    } else {
      setSaved(false);
    }
  }, [postId, savedPostsIds]);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await dispatch(savePostAction(postId));
      dispatch(increaseSavedByCount(postId));
      setSaved(true);
    } finally {
      setIsSaving(false);
    }
  };

  const handleUnsave = async () => {
    try {
      setIsSaving(true);
      await dispatch(unsavePostAction(postId));
      dispatch(decreaseSavedByCount(postId));
      setSaved(false);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <button
      onClick={saved ? handleUnsave : handleSave}
      className="flex items-center gap-1 mr-2 tooltip focus:outline-none"
      disabled={isSaving}
    >
      <motion.div
        whileTap={{ scale: 0.8 }}
        whileHover={{ scale: 1.15 }}
        transition={{ type: "spring", stiffness: 450, damping: 15 }}
        className="text-gray-500 dark:text-slate-400"
      >
        {isSaving ? (
          <span className="text-xs font-semibold text-gray-400">Saving...</span>
        ) : saved ? (
          <>
            <span className="tooltiptext bg-red-500 dark:bg-red-600">Remove from saved</span>
            <HiOutlineArchiveBoxXMark className="text-2xl text-red-500 dark:text-red-400" />
          </>
        ) : (
          <>
            <span className="tooltiptext bg-blue-500 dark:bg-blue-600">Save post</span>
            <HiOutlineArchiveBoxArrowDown className="text-2xl hover:text-blue-500 dark:hover:text-blue-400 transition-colors" />
          </>
        )}
      </motion.div>
    </button>
  );
};

export default memo(Save);
