import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { IoMdSearch } from "react-icons/io";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { useNavigate, Link } from "react-router-dom";

const Home = () => {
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

  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  const sliderRef = useRef(null);

  const [movieName, setMovieName] = useState("");
  const [error, setError] = useState("");

  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const navigate = useNavigate();

  const loadMovies = async (pageNo) => {
    try {
      setLoadingMore(true);
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/top_rated?api_key=f1c380a9abcbd0d1a231d8c6470ecd67&page=${pageNo}`
      );

      setMovies((prev) => [...prev, ...(res.data?.results || [])]);
      setLoadingMore(false);
    } catch {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    loadMovies(1);
  }, []);

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el || loadingMore) return;

    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 200) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (page > 1) {
      loadMovies(page);
    }
  }, [page]);

  const slideLeft = () => {
    sliderRef.current.scrollLeft -= 400;
  };

  const slideRight = () => {
    sliderRef.current.scrollLeft += 400;
  };

  const toggleFavorite = (movie) => {
    if (!USER_ID) return;

    let favs = getFavorites();

    if (isFavMovie(movie.id)) {
      favs = favs.filter((m) => m.id !== movie.id);
    } else {
      favs.push(movie);
    }

    saveFavorites(favs);
    setMovies([...movies]);
  };

  const handelSearch = () => {
    if (!movieName.trim()) {
      setError("Pls Enter Movie name");
      return;
    }
    setError("");
    navigate(`/result/${movieName}`);
    setShowSuggestions(false);
  };

  const fetchSuggestions = async (query) => {
    if (!query.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/search/multi?api_key=f1c380a9abcbd0d1a231d8c6470ecd67&query=${query}`
      );

      const filtered =
        res.data?.results?.filter(
          (item) =>
            (item.media_type === "movie" || item.media_type === "tv") &&
            item.poster_path
        ) || [];

      setSuggestions(filtered.slice(0, 12));
      setShowSuggestions(true);
    } catch {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  return (
    <>
      
      <section className="relative min-h-[75vh] text-white">
        <video
          src="/bgvideo.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col justify-center px-6 pt-24 pb-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Discover Movies & TV Shows
          </h1>

          <div className="relative max-w-xl">
            <input
              type="text"
              className="w-full border py-4 pl-6 pr-14 rounded-full text-white bg-black/60"
              value={movieName}
              onChange={(e) => {
                setMovieName(e.target.value);
                fetchSuggestions(e.target.value);
              }}
              onKeyDown={(e) => e.key === "Enter" && handelSearch()}
              placeholder="Search Movies or Tv Shows..."
            />

            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 p-3 rounded-full"
              onClick={handelSearch}
            >
              <IoMdSearch size={22} />
            </button>

           
            {showSuggestions && suggestions.length > 0 && (
              <div
                className="
                relative w-full mt-2 bg-black/95 rounded-xl border border-gray-700 
                z-[9999] h-[320px] overflow-y-auto overflow-x-hidden
                scroll-smooth
                scrollbar-thin scrollbar-thumb-indigo-500 scrollbar-track-gray-800
              "
              >
                {suggestions.map((item) => {
                  const name = item.title || item.name;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-indigo-600 cursor-pointer"
                      onClick={() => {
                        if (item.media_type === "tv") {
                          navigate(`/tv/${item.id}/details`);
                        } else {
                          navigate(`/movie/${item.id}/details`);
                        }
                      }}
                    >
                      <img
                        src={`https://image.tmdb.org/t/p/w92${item.poster_path}`}
                        className="w-10 h-14 object-cover rounded"
                        alt=""
                      />
                      <div>
                        <div>{name}</div>
                        <div className="text-xs text-gray-400">
                          ⭐ {item.vote_average?.toFixed(1)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="text-red-500 mt-2">{error}</div>
        </div>
      </section>

      
      <section className="bg-black text-white px-4 sm:px-6 py-12 relative">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
          ⭐ Top Rated Movies
        </h2>

        <div className="relative">
          <button
            onClick={slideLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/70 p-3 rounded-full"
          >
            <FaChevronLeft size={24} />
          </button>

          <button
            onClick={slideRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/70 p-3 rounded-full"
          >
            <FaChevronRight size={24} />
          </button>

          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth px-10"
          >
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="relative min-w-[200px] sm:min-w-[220px] bg-gray-900 rounded-xl overflow-hidden group"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-110"
                  alt=""
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <Link
                    to={`/movie/${movie.id}/details`}
                    className="bg-indigo-600 px-4 py-2 rounded"
                  >
                    View Details
                  </Link>
                </div>

                <button
                  onClick={() => toggleFavorite(movie)}
                  className="absolute top-2 right-2 bg-black/70 p-2 rounded-full"
                >
                  {isFavMovie(movie.id) ? (
                    <AiFillHeart className="text-red-500" size={22} />
                  ) : (
                    <AiOutlineHeart className="text-white" size={22} />
                  )}
                </button>

                <div className="p-3">
                  <h3 className="font-semibold text-sm truncate">
                    {movie.title}
                  </h3>
                </div>
              </div>
            ))}

            {loadingMore && (
              <div className="min-w-[200px] flex items-center justify-center">
                Loading...
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
