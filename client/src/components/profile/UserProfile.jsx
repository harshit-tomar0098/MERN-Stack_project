import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getUserAction } from "../../redux/actions/userActions";
import PostOnProfile from "../post/PostOnProfile";
import OwnProfileCard from "./OwnProfileCard";
import CommonLoading from "../loader/CommonLoading";
import NoPost from "../../assets/nopost.jpg";
import { Grid, List, Heart, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UserProfile = ({ userData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("grid"); // 'grid', 'list'
  
  const user = useSelector((state) => state.user?.user);
  const posts = user?.posts;

  useEffect(() => {
    setLoading(true);
    const fetchUser = async () => {
      await dispatch(getUserAction(userData._id));
    };
    fetchUser().then(() => setLoading(false));
  }, [dispatch, userData._id]);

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

  return (
    <>
      {loading || !user || !posts ? (
        <div className="flex justify-center items-center h-screen">
          <CommonLoading />
        </div>
      ) : (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
          {/* Instagram Header section */}
          <OwnProfileCard user={user} />

          {/* Instagram Tab Navigation */}
          <div className="border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-center space-x-12 text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-500">
            <button
              onClick={() => setActiveTab("grid")}
              className={`flex items-center gap-2 py-3 border-t-2 transition duration-200 ${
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
              className={`flex items-center gap-2 py-3 border-t-2 transition duration-200 ${
                activeTab === "list"
                  ? "border-gray-800 dark:border-slate-200 text-gray-800 dark:text-slate-200"
                  : "border-transparent hover:text-gray-600 dark:hover:text-slate-350"
              }`}
            >
              <List size={15} />
              Posts List
            </button>
          </div>

          {/* Posts Grid Layout */}
          {posts.length === 0 ? (
            <div className="text-center py-10 flex flex-col items-center justify-center">
              <p className="font-semibold text-gray-450 dark:text-slate-400 mb-4">
                You haven't posted anything yet
              </p>
              <img
                className="max-w-xs md:max-w-md rounded-2xl opacity-75 shadow-sm border border-gray-100 dark:border-slate-800"
                src={NoPost}
                alt="no posts"
              />
            </div>
          ) : activeTab === "grid" ? (
            <div className="grid grid-cols-3 gap-1.5 md:gap-4">
              {posts.map((post) => {
                const hasMedia = !!post.fileUrl;
                const isImg = isImageFile(post.fileUrl);
                const isVid = isVideoFile(post.fileUrl);
                
                return (
                  <div
                    key={post._id}
                    onClick={() => {
                      if (post.isMember) {
                        navigate(`/my/post/${post._id}`);
                      }
                    }}
                    className={`relative group aspect-square rounded-xl overflow-hidden cursor-pointer border border-gray-150/40 dark:border-slate-800/80 transition shadow-sm ${
                      post.isMember ? "opacity-100" : "opacity-45 pointer-events-none"
                    }`}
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
                    {/* Text Only Post Fallback */}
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
            /* Fallback Posts List Layout */
            <div className="max-w-2xl mx-auto space-y-4">
              {posts.map((post) => (
                <PostOnProfile key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default UserProfile;
