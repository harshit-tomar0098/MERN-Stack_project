import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import debounce from "lodash/debounce";
import JoinModal from "../modals/JoinModal";
import { MoonLoader } from "react-spinners";
import { MdClear } from "react-icons/md";
import { Search as SearchIcon } from "lucide-react";

const BASE_URL = process.env.REACT_APP_API_URL || "";

const Search = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [community, setCommunity] = useState(null);
  const [joinedCommunity, setJoinedCommunity] = useState(null);
  const [loading, setLoading] = useState(false);
  const accessToken = JSON.parse(localStorage.getItem("profile"))?.accessToken;

  const setInitialValue = () => {
    setUsers([]);
    setPosts([]);
    setCommunity(null);
    setJoinedCommunity(null);
    setLoading(false);
  };

  const debouncedHandleSearch = useMemo(
    () =>
      debounce((q) => {
        setLoading(true);
        const encodedQuery = encodeURIComponent(q);
        axios
          .get(`${BASE_URL}/search?q=${encodedQuery}`, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          })
          .then((res) => {
            const { posts, users, community, joinedCommunity } = res.data;
            setPosts(posts || []);
            setUsers(users || []);
            setCommunity(community || null);
            setJoinedCommunity(joinedCommunity || null);
            setLoading(false);
          })
          .catch(() => {
            setLoading(false);
          });
      }, 600),
    [accessToken]
  );

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (value === "") {
      setInitialValue();
      return;
    }

    debouncedHandleSearch(value);
  };

  const clearValues = () => {
    setInitialValue();
    setInputValue("");
  };

  useEffect(() => {
    return () => {
      setInitialValue();
    };
  }, []);

  const [joinModalVisibility, setJoinModalVisibility] = useState(false);
  const toggleModal = () => {
    setJoinModalVisibility((prev) => !prev);
  };

  return (
    <div className="relative">
      <div className="relative flex items-center">
        <input
          type="text"
          id="search"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Search people, posts or communities..."
          className="h-10 py-1 bg-white/80 dark:bg-slate-900/60 border border-gray-200/50 dark:border-slate-800/80 w-full md:w-[540px] rounded-xl text-sm shadow-sm focus:outline-none focus:border-blue-500 dark:focus:border-blue-500/50 transition duration-300 pl-10 pr-10 text-gray-800 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500"
          aria-label="Search"
          autoComplete="off"
        />
        <span className="absolute left-3.5 text-gray-400 dark:text-slate-500">
          <SearchIcon size={16} />
        </span>
        {inputValue !== "" && (
          <button
            type="button"
            className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-slate-350 focus:outline-none"
            onClick={clearValues}
          >
            <MdClear size={18} />
          </button>
        )}
      </div>

      {inputValue !== "" && (
        <div
          onBlur={() => !community && clearValues()}
          className="absolute left-0 w-full md:w-[540px] mt-2 bg-white dark:bg-slate-900 border border-gray-200/50 dark:border-slate-800/80 rounded-xl shadow-2xl z-50 overflow-hidden transition-colors duration-300"
        >
          {loading && (
            <div className="flex items-center justify-center py-4 px-4 text-sm text-gray-500 dark:text-slate-400">
              <MoonLoader size={16} color={"#3b82f6"} />
              <span className="ml-2.5 font-semibold">Searching...</span>
            </div>
          )}

          {!loading && posts.length === 0 && users.length === 0 && !community && !joinedCommunity && (
            <div className="py-4 text-center text-sm text-gray-500 dark:text-slate-400">
              No results found
            </div>
          )}

          {posts.length > 0 && (
            <ul className="border-b border-gray-100 dark:border-slate-800/50">
              <div className="px-4 py-1.5 bg-gray-50 dark:bg-slate-950/40 text-[10px] font-bold uppercase tracking-wider text-gray-450 dark:text-slate-500">
                Posts
              </div>
              {posts.map((post) => (
                <li key={post._id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors">
                  <div
                    onClick={() => {
                      navigate(`/post/${post._id}`);
                      clearValues();
                    }}
                    className="block p-3 cursor-pointer"
                  >
                    <div className="flex items-start">
                      <img
                        src={post.user.avatar}
                        alt={post.user.name}
                        className="h-8 w-8 rounded-full object-cover border border-gray-150 dark:border-slate-800 flex-shrink-0"
                        loading="lazy"
                      />
                      <div className="ml-3">
                        <div className="font-semibold text-sm text-gray-800 dark:text-slate-200">
                          {post.content.substring(0, 60)}{post.content.length > 60 ? "..." : ""}
                        </div>
                        <div className="text-[11px] text-gray-400 dark:text-slate-400 mt-0.5">
                          Posted by {post.user.name} in <span className="text-blue-500">{post.community.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {users.length > 0 && (
            <ul className="border-b border-gray-100 dark:border-slate-800/50">
              <div className="px-4 py-1.5 bg-gray-50 dark:bg-slate-950/40 text-[10px] font-bold uppercase tracking-wider text-gray-450 dark:text-slate-500">
                People
              </div>
              {users.map((user) => (
                <li key={user._id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors">
                  <div
                    onClick={() => {
                      navigate(`/user/${user._id}`);
                      clearValues();
                    }}
                    className="block p-3 cursor-pointer"
                  >
                    <div className="flex items-center">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-8 w-8 rounded-full object-cover border border-gray-150 dark:border-slate-800 flex-shrink-0"
                      />
                      <div className="ml-3">
                        <div className="font-semibold text-sm text-gray-800 dark:text-slate-200">
                          {user.name}
                        </div>
                        <div className="text-[11px] text-gray-400 dark:text-slate-400">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {community && (
            <div>
              <div className="px-4 py-1.5 bg-gray-50 dark:bg-slate-950/40 text-[10px] font-bold uppercase tracking-wider text-gray-450 dark:text-slate-500">
                Community Invitation
              </div>
              <div className="p-3 hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center">
                    <img
                      src={community.banner}
                      alt={community.name}
                      className="h-8 w-8 rounded-lg object-cover border border-gray-150 dark:border-slate-800 flex-shrink-0"
                    />
                    <div className="ml-3">
                      <p className="font-semibold text-sm text-gray-850 dark:text-slate-250">{community.name}</p>
                      <p className="text-[11px] text-gray-400 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {community.description}
                      </p>
                    </div>
                  </div>
                  {!community.isMember && (
                    <>
                      <JoinModal
                        show={joinModalVisibility}
                        onClose={() => {
                          toggleModal(false);
                          setCommunity(null);
                        }}
                        community={community}
                      />
                      <button
                        type="button"
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md transition-colors"
                        onClick={() => toggleModal(true)}
                      >
                        Join
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {joinedCommunity && (
            <div
              key={joinedCommunity._id}
              onClick={() => {
                navigate(`/community/${joinedCommunity.name}`);
                clearValues();
              }}
              className="block p-3 hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
            >
              <div className="flex items-center">
                <img
                  src={joinedCommunity.banner}
                  alt={joinedCommunity.name}
                  className="h-8 w-8 rounded-lg object-cover border border-gray-150 dark:border-slate-800 flex-shrink-0"
                />
                <div className="ml-3">
                  <p className="font-semibold text-sm text-blue-500">
                    {joinedCommunity.name}
                  </p>
                  <p className="text-[11px] text-gray-450 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {joinedCommunity.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
