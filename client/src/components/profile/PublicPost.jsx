import { useEffect, useState } from "react";
import Post from "../post/Post";
import { useSelector, useDispatch } from "react-redux";
import { getPublicPostsAction } from "../../redux/actions/postActions";
import CommonLoading from "../loader/CommonLoading";
import { Grid, List, Heart, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PublicPost = ({ publicUserId }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("grid"); // 'grid', 'list'
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const publicPosts = useSelector((state) => state.posts?.publicPosts);

  useEffect(() => {
    const getPublicPosts = async () => {
      setLoading(true);
      await dispatch(getPublicPostsAction(publicUserId));
      setLoading(false);
    };
    getPublicPosts();
  }, [dispatch, publicUserId]);

  const isImageFile = (fileUrl) => {
    if (!fileUrl) return false;
    const validExtensions = [".jpg", ".png", ".jpeg", ".gif", ".webp", ".svg"];
    const fileExtension = fileUrl.slice(fileUrl.lastIndexOf(".")).toLowerCase();
    return validExtensions.includes(fileExtension);
  };

  const isVideoFile = (fileUrl) => {
    if (!fileUrl) return false;
    const validExtensions = [".mp4", ".mov", ".avi", ".webm", ".mkv"];
    const fileExtension = fileUrl.slice(fileUrl.lastIndexOf(".")).toLowerCase();
    return validExtensions.includes(fileExtension);
  };

  if (loading) {
    return (
      <div className="flex mt-8 justify-center items-center">
        <CommonLoading />
      </div>
    );
  }

  return (
    <div className="my-6 border-t border-gray-100 dark:border-slate-800/80 pt-4">
      {/* Instagram Posts Tab Selector */}
      <div className="flex items-center justify-center space-x-12 text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-6">
        <button
          onClick={() => setActiveTab("grid")}
          className={`flex items-center gap-2 py-2 border-t-2 transition duration-200 ${
            activeTab === "grid"
              ? "border-gray-800 dark:border-slate-200 text-gray-800 dark:text-slate-200"
              : "border-transparent hover:text-gray-600 dark:hover:text-slate-350"
          }`}
        >
          <Grid size={15} />
          Posts Grid
        </button>
        <button
          onClick={() => setActiveTab("list")}
          className={`flex items-center gap-2 py-2 border-t-2 transition duration-200 ${
            activeTab === "list"
              ? "border-gray-800 dark:border-slate-200 text-gray-800 dark:text-slate-200"
              : "border-transparent hover:text-gray-600 dark:hover:text-slate-350"
          }`}
        >
          <List size={15} />
          Feed View
        </button>
      </div>

      {publicPosts?.length === 0 ? (
        <p className="text-center text-gray-450 dark:text-slate-450 italic py-10">
          User has not posted anything yet. Check back later!
        </p>
      ) : activeTab === "grid" ? (
        /* 3-Column Instagram grid */
        <div className="grid grid-cols-3 gap-1.5 md:gap-4">
          {publicPosts?.map((post) => {
            const hasMedia = !!post.fileUrl;
            const isImg = isImageFile(post.fileUrl);
            const isVid = isVideoFile(post.fileUrl);

            return (
              <div
                key={post._id}
                onClick={() => {
                  navigate(`/post/${post._id}`);
                }}
                className="relative group aspect-square rounded-xl overflow-hidden cursor-pointer border border-gray-150/40 dark:border-slate-800/80 transition shadow-sm"
              >
                {/* Media Thumbnail */}
                {hasMedia && isImg && (
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    src={post.fileUrl}
                    alt={post.content}
                    loading="lazy"
                  />
                )}
                {hasMedia && isVid && (
                  <video
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    src={post.fileUrl}
                    muted
                    playsInline
                  />
                )}
                {/* Text Only Fallback */}
                {!hasMedia && (
                  <div className="w-full h-full bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-blue-500/10 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-blue-950/20 flex flex-col justify-between p-4 md:p-5 group-hover:from-indigo-500/15 group-hover:to-blue-500/15 transition duration-500">
                    <p className="text-xs md:text-sm font-semibold text-gray-800 dark:text-slate-200 line-clamp-5 leading-relaxed">
                      {post.content}
                    </p>
                    <span className="text-[9px] md:text-[10px] font-bold text-blue-500 dark:text-blue-400 uppercase tracking-wider">
                      {post.community?.name}
                    </span>
                  </div>
                )}

                {/* Instagram Hover Stats Overlay */}
                <div className="absolute inset-0 bg-black/40 dark:bg-black/60 flex items-center justify-center space-x-6 md:space-x-8 opacity-0 group-hover:opacity-100 transition duration-200 text-white select-none">
                  <span className="flex items-center gap-1.5 font-bold text-sm md:text-base">
                    <Heart size={18} fill="white" className="text-white" />
                    {post.likes?.length ?? 0}
                  </span>
                  <span className="flex items-center gap-1.5 font-bold text-sm md:text-base">
                    <MessageCircle size={18} fill="white" className="text-white" />
                    {post.comments?.length ?? 0}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Instagram Feed layout fallback */
        <div className="max-w-2xl mx-auto space-y-4">
          {publicPosts?.map((post) => (
            <Post key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PublicPost;
