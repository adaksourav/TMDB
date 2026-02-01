import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BackButton from "./BackButton";

const GENRES = {
  Action: 28,
  Adventure: 12,
  Comedy: 35,
  Drama: 18,
  Thriller: 53,
};

const Favorites = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const USER_ID = user?.id;

  const [movies, setMovies] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [rating, setRating] = useState(0);
  const [genre, setGenre] = useState("all");

  useEffect(() => {
    if (!USER_ID) return;

    setMovies(
      JSON.parse(localStorage.getItem(`fav_movies_user_${USER_ID}`)) || []
    );

    setTvShows(
      JSON.parse(localStorage.getItem(`fav_tv_user_${USER_ID}`)) || []
    );
  }, [USER_ID]);

  const removeFromFav = (id, type) => {
    const key = `fav_${type}_user_${USER_ID}`;
    const updated =
      JSON.parse(localStorage.getItem(key))?.filter((i) => i.id !== id) || [];

    localStorage.setItem(key, JSON.stringify(updated));

    if (type === "movies") setMovies(updated);
    if (type === "tv") setTvShows(updated);
  };

  const filterData = (data) => {
    let result = [...data];

    if (rating > 0) result = result.filter((i) => i.vote_average >= rating);

    if (genre !== "all")
      result = result.filter((i) =>
        i.genre_ids?.includes(GENRES[genre])
      );

    return result;
  };

  const filteredMovies = filterData(movies);
  const filteredTvShows = filterData(tvShows);

  const isEmpty =
    filteredMovies.length === 0 && filteredTvShows.length === 0;

  if (!user) {
    return (
      <p className="text-center text-xl mt-10 text-gray-400">
        Please login to view favorites
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 py-8">
      <div className="flex justify-end mb-4">
        <BackButton />
      </div>

      <h2 className="text-3xl font-bold mb-6">Your Favorites</h2>

     
      <div className="bg-gray-900 rounded-xl p-4 mb-8 flex gap-4 justify-center flex-wrap">
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="bg-black border border-gray-700 px-4 py-2 rounded-lg text-white"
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
          className="bg-black border border-gray-700 px-4 py-2 rounded-lg text-white"
        >
          <option value="all">All Genres</option>
          {Object.keys(GENRES).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {isEmpty && (
        <div className="text-center mt-20">
          <p className="text-2xl font-semibold text-gray-400">
            No favorites found
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Try changing filters or add some favorites
          </p>
        </div>
      )}

      
      {filteredMovies.length > 0 && (
        <>
          <h3 className="text-2xl font-semibold mb-4">Movies</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 mb-12">
            {filteredMovies.map((m) => (
              <div
                key={m.id}
                className="relative bg-gray-900 rounded-xl overflow-hidden group"
              >
                
                <img
                  src={`https://image.tmdb.org/t/p/w500${m.poster_path}`}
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
                  alt={m.title}
                />

                
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-3">
                  <Link
                    to={`/movie/${m.id}/details`}
                    className="bg-indigo-600 px-4 py-2 rounded text-white text-sm"
                  >
                    View Details
                  </Link>

                  <button
                    onClick={() => removeFromFav(m.id, "movies")}
                    className="bg-red-600 px-4 py-2 rounded text-white text-sm"
                  >
                    Remove
                  </button>
                </div>

                
                <div className="p-3 bg-black">
                  <p className="text-sm font-semibold text-white truncate">
                    {m.title}
                  </p>
                  <p className="text-xs text-gray-400">
                    ⭐ {m.vote_average?.toFixed(1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

     
      {filteredTvShows.length > 0 && (
        <>
          <h3 className="text-2xl font-semibold mb-4">TV Shows</h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {filteredTvShows.map((t) => (
              <div
                key={t.id}
                className="relative bg-gray-900 rounded-xl overflow-hidden group"
              >
             
                <img
                  src={`https://image.tmdb.org/t/p/w500${t.poster_path}`}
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
                  alt={t.name}
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-3">
                  <Link
                    to={`/tv/${t.id}/details`}
                    className="bg-indigo-600 px-4 py-2 rounded text-white text-sm"
                  >
                    View Details
                  </Link>

                  <button
                    onClick={() => removeFromFav(t.id, "tv")}
                    className="bg-red-600 px-4 py-2 rounded text-white text-sm"
                  >
                    Remove
                  </button>
                </div>

                <div className="p-3 bg-black">
                  <p className="text-sm font-semibold text-white truncate">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    ⭐ {t.vote_average?.toFixed(1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Favorites;
