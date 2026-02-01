import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import BackButton from "./BackButton";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const GENRES = {
  Action: 10759,
  Drama: 18,
  Comedy: 35,
  Crime: 80,
  Mystery: 9648,
};

const TvShows = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const USER_ID = user?.id;

  const getFavKey = () =>
    USER_ID ? `fav_tv_user_${USER_ID}` : null;

  const getFavorites = () =>
    JSON.parse(localStorage.getItem(getFavKey())) || [];

  const saveFavorites = (data) =>
    localStorage.setItem(getFavKey(), JSON.stringify(data));

  const isFavShow = (id) =>
    getFavorites().some((s) => s.id === id);

  const { type } = useParams();

  const [shows, setShows] = useState([]);
  const [filteredShows, setFilteredShows] = useState([]);

  const [rating, setRating] = useState(0);
  const [genre, setGenre] = useState("all");

  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);

  const fetchShows = async (pageNo, reset = false) => {
    try {
      setLoadingMore(true);
      const res = await axios.get(
        `https://api.themoviedb.org/3/tv/${type}?api_key=f1c380a9abcbd0d1a231d8c6470ecd67&page=${pageNo}`
      );

      const newData = res.data?.results || [];

      if (newData.length === 0) {
        setHasMore(false);
      }

      if (reset) {
        setShows(newData);
        setFilteredShows(newData);
      } else {
        setShows((prev) => [...prev, ...newData]);
        setFilteredShows((prev) => [...prev, ...newData]);
      }

      setLoadingMore(false);
    } catch {
      setLoadingMore(false);
    }
  };

  
  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchShows(1, true);
  }, [type]);

  useEffect(() => {
    let data = shows;

    if (rating > 0)
      data = data.filter((t) => t.vote_average >= rating);

    if (genre !== "all")
      data = data.filter((t) =>
        t.genre_ids?.includes(GENRES[genre])
      );

    setFilteredShows(data);
  }, [rating, genre, shows]);

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loadingMore) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [loadingMore, hasMore]);

  useEffect(() => {
    if (page > 1) {
      fetchShows(page);
    }
  }, [page]);

  const toggleFavorite = (tv) => {
    if (!USER_ID) return;

    let favs = getFavorites();

    if (isFavShow(tv.id)) {
      favs = favs.filter((s) => s.id !== tv.id);
    } else {
      favs.push({
        id: tv.id,
        name: tv.name,
        poster_path: tv.poster_path,
        vote_average: tv.vote_average,
        overview: tv.overview,
        genre_ids: tv.genre_ids,
      });
    }

    saveFavorites(favs);
    setFilteredShows([...filteredShows]);
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 py-8">
      <div className="flex justify-end mb-4">
        <BackButton />
      </div>

      <h2 className="text-2xl font-bold capitalize mb-6">
        {type?.replace("_", " ")} TV Shows
      </h2>

      <div className="flex gap-4 mb-6 flex-wrap">
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="bg-gray-900 border border-gray-700 px-3 py-2 rounded text-white"
        >
          <option value="0">All Ratings</option>
          <option value="5">5+</option>
          <option value="6">6+</option>
          <option value="7">7+</option>
          <option value="8">8+</option>
        </select>

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="bg-gray-900 border border-gray-700 px-3 py-2 rounded text-white"
        >
          <option value="all">All Genres</option>
          {Object.keys(GENRES).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

     
      {filteredShows.length === 0 && !loadingMore ? (
        <div className="flex justify-center items-center h-60">
          <p className="text-xl text-gray-400 font-semibold">
            TV shows not found 😔
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {filteredShows.map((tv) => (
              <div
                key={tv.id}
                className="relative bg-gray-900 rounded-xl overflow-hidden group"
              >
               
                <img
                  src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                  className="
                    w-full
                    h-[260px]
                    md:h-[300px]
                    lg:h-[360px]
                    xl:h-[420px]
                    object-cover
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                  alt={tv.name}
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <Link
                    to={`/tv/${tv.id}/details`}
                    className="bg-indigo-600 px-4 py-2 rounded text-white text-sm"
                  >
                    View Details
                  </Link>
                </div>

               
                <button
                  onClick={() => toggleFavorite(tv)}
                  className="absolute top-2 right-2 bg-black/70 p-2 rounded-full z-10"
                >
                  {isFavShow(tv.id) ? (
                    <AiFillHeart className="text-red-500" size={20} />
                  ) : (
                    <AiOutlineHeart className="text-white" size={20} />
                  )}
                </button>

                
                <div className="p-3 bg-black">
                  <p className="text-sm font-semibold text-white truncate">
                    {tv.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    ⭐ {tv.vote_average?.toFixed(1)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {hasMore && (
            <div
              ref={loaderRef}
              className="h-20 flex items-center justify-center text-gray-400"
            >
              {loadingMore ? "Loading more shows..." : "Scroll to load more"}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TvShows;
