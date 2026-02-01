import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import BackButton from "./BackButton";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const GENRES = {
  Action: 28,
  Adventure: 12,
  Comedy: 35,
  Drama: 18,
  Horror: 27,
  Romance: 10749,
  Thriller: 53,
};

const Result = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const USER_ID = user?.id;

  const getKey = (type) =>
    USER_ID ? `fav_${type}_user_${USER_ID}` : null;

  const getFavorites = (key) =>
    JSON.parse(localStorage.getItem(key)) || [];

  const saveFavorites = (key, data) =>
    localStorage.setItem(key, JSON.stringify(data));

  const isFav = (id, key) =>
    getFavorites(key).some((i) => i.id === id);

  const { movieName } = useParams();

  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [mediaType, setMediaType] = useState("all");
  const [genre, setGenre] = useState("all");
  const [minRating, setMinRating] = useState(0);

  const loaderRef = useRef(null);

  const fetchResults = async (pageNo, reset = false) => {
    try {
      setLoadingMore(true);

      const res = await axios.get(
        `https://api.themoviedb.org/3/search/multi?api_key=f1c380a9abcbd0d1a231d8c6470ecd67&query=${movieName}&page=${pageNo}`
      );

      const newData = res.data?.results || [];

      if (newData.length === 0) {
        setHasMore(false);
      }

      if (reset) {
        setResults(newData);
      } else {
        setResults((prev) => [...prev, ...newData]);
      }

      setLoadingMore(false);
    } catch {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchResults(1, true);
  }, [movieName]);

  useEffect(() => {
    if (page > 1) {
      fetchResults(page);
    }
  }, [page]);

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

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [loadingMore, hasMore]);

 
  const toggleFavorite = (item) => {
    if (!USER_ID) return;

    const key =
      item.media_type === "tv"
        ? getKey("tv")
        : getKey("movies");

    let favs = getFavorites(key);

    if (isFav(item.id, key)) {
      favs = favs.filter((i) => i.id !== item.id);
    } else {
      favs.push({
        id: item.id,
        title: item.title || item.name,
        poster_path: item.poster_path,
        vote_average: item.vote_average,
        overview: item.overview,
      });
    }

    saveFavorites(key, favs);
    setResults([...results]);
  };

  const filteredResults = results.filter((item) => {
    if (item.media_type !== "movie" && item.media_type !== "tv")
      return false;
    if (mediaType !== "all" && item.media_type !== mediaType)
      return false;
    if (item.vote_average < minRating) return false;
    if (
      genre !== "all" &&
      !item.genre_ids?.includes(Number(genre))
    )
      return false;
    if (!item.poster_path) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 py-8">
      <div className="flex justify-end mb-4">
        <BackButton />
      </div>

   
      <div className="bg-gray-900 rounded-xl p-4 mb-6 flex flex-wrap gap-4 justify-center">
        <select
          value={mediaType}
          onChange={(e) => setMediaType(e.target.value)}
          className="bg-black border border-gray-700 px-4 py-2 rounded-lg text-white"
        >
          <option value="all">All</option>
          <option value="movie">Movie</option>
          <option value="tv">TV</option>
        </select>

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="bg-black border border-gray-700 px-4 py-2 rounded-lg text-white"
        >
          <option value="all">All Genres</option>
          {Object.keys(GENRES).map((g) => (
            <option key={g} value={GENRES[g]}>
              {g}
            </option>
          ))}
        </select>

        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="bg-black border border-gray-700 px-4 py-2 rounded-lg text-white"
        >
          <option value="0">All Ratings</option>
          <option value="5">5+</option>
          <option value="6">6+</option>
          <option value="7">7+</option>
          <option value="8">8+</option>
        </select>
      </div>

     
      {filteredResults.length === 0 && !loadingMore ? (
        <div className="flex justify-center items-center h-60">
          <p className="text-xl font-semibold text-gray-400">
            No movies or TV shows found 😔
          </p>
        </div>
      ) : (
        <>
          <div className="mx-auto max-w-[1600px]">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {filteredResults.map((item) => {
                const key =
                  item.media_type === "tv"
                    ? getKey("tv")
                    : getKey("movies");

                return (
                  <div
                    key={item.id}
                    className="relative bg-gray-900 rounded-xl overflow-hidden group"
                  >
                  
                    <img
                      src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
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
                      alt={item.title || item.name}
                    />

                  
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <Link
                        to={`/${item.media_type}/${item.id}/details`}
                        className="bg-indigo-600 px-4 py-2 rounded text-white text-sm"
                      >
                        View Details
                      </Link>
                    </div>

                  
                    <button
                      onClick={() => toggleFavorite(item)}
                      className="absolute top-2 right-2 bg-black/70 p-2 rounded-full z-10"
                    >
                      {isFav(item.id, key) ? (
                        <AiFillHeart className="text-red-500" size={20} />
                      ) : (
                        <AiOutlineHeart className="text-white" size={20} />
                      )}
                    </button>

                    <div className="p-3 bg-black">
                      <p className="text-sm font-semibold text-white truncate">
                        {item.title || item.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        ⭐ {item.vote_average?.toFixed(1)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

         
          {hasMore && (
            <div
              ref={loaderRef}
              className="h-20 flex items-center justify-center text-gray-400"
            >
              {loadingMore ? "Loading more results..." : "Scroll to load more"}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Result;
