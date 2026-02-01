import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import BackButton from "./BackButton";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const Movies = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const USER_ID = user?.id;

  const getFavKey = () =>
    USER_ID ? `fav_movies_user_${USER_ID}` : null;

  const getFavorites = () =>
    JSON.parse(localStorage.getItem(getFavKey())) || [];

  const saveFavorites = (data) =>
    localStorage.setItem(getFavKey(), JSON.stringify(data));

  const isFavMovie = (id) =>
    getFavorites().some((m) => m.id === id);

  const { type } = useParams();

  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);

  const [rating, setRating] = useState(0);
  const [genre, setGenre] = useState("");

  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);

  const genres = {
    Action: 28,
    Drama: 18,
    Comedy: 35,
    Horror: 27,
    Romance: 10749,
  };

  
  const fetchMovies = async (pageNo, reset = false) => {
    try {
      setLoadingMore(true);
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${type}?api_key=f1c380a9abcbd0d1a231d8c6470ecd67&page=${pageNo}`
      );

      const newData = res.data?.results || [];

      if (newData.length === 0) {
        setHasMore(false);
      }

      if (reset) {
        setMovies(newData);
        setFilteredMovies(newData);
      } else {
        setMovies((prev) => [...prev, ...newData]);
        setFilteredMovies((prev) => [...prev, ...newData]);
      }

      setLoadingMore(false);
    } catch (err) {
      setLoadingMore(false);
    }
  };

 
  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchMovies(1, true);
  }, [type]);

 
  useEffect(() => {
    let data = movies;

    if (rating > 0)
      data = data.filter((m) => m.vote_average >= rating);

    if (genre)
      data = data.filter((m) =>
        m.genre_ids?.includes(genres[genre])
      );

    setFilteredMovies(data);
  }, [rating, genre, movies]);

  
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
      fetchMovies(page);
    }
  }, [page]);

  const toggleFavorite = (movie) => {
    if (!USER_ID) return;

    let favs = getFavorites();

    if (isFavMovie(movie.id)) {
      favs = favs.filter((m) => m.id !== movie.id);
    } else {
      favs.push({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        overview: movie.overview,
      });
    }

    saveFavorites(favs);
    setFilteredMovies([...filteredMovies]);
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 py-8">
      <div className="flex justify-end mb-4">
        <BackButton />
      </div>

      <h2 className="text-2xl font-bold capitalize mb-6">
        {type?.replace("_", " ")} Movies
      </h2>

    
      <div className="flex gap-4 mb-6">
        <select
          className="bg-gray-900 border border-gray-700 px-3 py-2 rounded text-white"
          onChange={(e) => setRating(+e.target.value)}
        >
          <option value="0">All Ratings</option>
          <option value="7">7+</option>
          <option value="8">8+</option>
          <option value="9">9+</option>
        </select>

        <select
          className="bg-gray-900 border border-gray-700 px-3 py-2 rounded text-white"
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">All Genres</option>
          {Object.keys(genres).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      
      {filteredMovies.length === 0 && !loadingMore ? (
        <div className="flex justify-center items-center h-60">
          <p className="text-xl text-gray-400 font-semibold">
            {type === "tv"
              ? "TV Shows not found 😔"
              : "Movies not found 😔"}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {filteredMovies.map((movie) => (
              <div
                key={movie.id}
                className="relative bg-gray-900 rounded-xl overflow-hidden group"
              >
               
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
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
                  alt={movie.title}
                />

               
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <Link
                    to={`/movie/${movie.id}/details`}
                    className="bg-indigo-600 px-4 py-2 rounded text-white text-sm"
                  >
                    View Details
                  </Link>
                </div>

                <button
                  onClick={() => toggleFavorite(movie)}
                  className="absolute top-2 right-2 bg-black/70 p-2 rounded-full z-10"
                >
                  {isFavMovie(movie.id) ? (
                    <AiFillHeart className="text-red-500" size={20} />
                  ) : (
                    <AiOutlineHeart className="text-white" size={20} />
                  )}
                </button>

                
                <div className="p-3 bg-black">
                  <p className="text-sm font-semibold text-white truncate">
                    {movie.title}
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
              {loadingMore ? "Loading more movies..." : "Scroll to load more"}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Movies;
