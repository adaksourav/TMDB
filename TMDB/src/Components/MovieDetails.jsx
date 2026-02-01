import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useLocation } from "react-router-dom";
import BackButton from "./BackButton";

const MovieDetails = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const USER_ID = user?.id;

  const location = useLocation();
  const isTv = location.pathname.includes("/tv/");
  const key = USER_ID
    ? `${isTv ? "fav_tv" : "fav_movies"}_user_${USER_ID}`
    : null;

  const getFavorites = () =>
    JSON.parse(localStorage.getItem(key)) || [];

  const saveFavorites = (data) =>
    localStorage.setItem(key, JSON.stringify(data));

  const { id } = useParams();

  const [data, setData] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailerKey, setTrailerKey] = useState(null);

  const isFav = () =>
    getFavorites().some((i) => i.id === data?.id);

  const toggleFavorite = () => {
    if (!USER_ID) return;

    let favs = getFavorites();

    if (isFav()) {
      favs = favs.filter((i) => i.id !== data.id);
    } else {
      favs.push({
        id: data.id,
        title: data.title || data.name,
        poster_path: data.poster_path,
        vote_average: data.vote_average,
        overview: data.overview,
      });
    }

    saveFavorites(favs);
    setData({ ...data });
  };

  useEffect(() => {
    const fetchAll = async () => {
      const base = `https://api.themoviedb.org/3/${
        isTv ? "tv" : "movie"
      }/${id}?api_key=f1c380a9abcbd0d1a231d8c6470ecd67`;

      const creditsUrl = `https://api.themoviedb.org/3/${
        isTv ? "tv" : "movie"
      }/${id}/credits?api_key=f1c380a9abcbd0d1a231d8c6470ecd67`;

      const videosUrl = `https://api.themoviedb.org/3/${
        isTv ? "tv" : "movie"
      }/${id}/videos?api_key=f1c380a9abcbd0d1a231d8c6470ecd67`;

      const [detailsRes, creditsRes, videosRes] =
        await Promise.all([
          axios.get(base),
          axios.get(creditsUrl),
          axios.get(videosUrl),
        ]);

      setData(detailsRes.data);
      setCast(creditsRes.data.cast?.slice(0, 12) || []);

      const trailer = videosRes.data.results?.find(
        (v) => v.type === "Trailer" && v.site === "YouTube"
      );
      setTrailerKey(trailer?.key || null);
    };

    fetchAll();
  }, [id, isTv]);

  if (!data) return null;

  return (
    <div className="min-h-screen bg-black text-white">
    
      {data.backdrop_path && (
        <div className="relative w-full h-[60vh] md:h-[65vh] lg:h-[70vh] overflow-hidden">
         
          <img
            src={`https://image.tmdb.org/t/p/original${data.backdrop_path}`}
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl"
            alt="bg"
          />

          
          <div className="absolute inset-0 bg-black/60"></div>

     
          <img
            src={`https://image.tmdb.org/t/p/original${data.backdrop_path}`}
            className="relative z-10 w-full h-full object-contain"
            alt="banner"
          />

         
          <div className="absolute top-4 left-4 z-20">
            <BackButton />
          </div>
        </div>
      )}

      <div className="px-6 py-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <img
            src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
            className="rounded-xl"
            alt="poster"
          />

          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold mb-2">
              {data.title || data.name}
            </h1>

            {data.tagline && (
              <p className="italic text-gray-400 mb-4">
                "{data.tagline}"
              </p>
            )}

            <p className="mb-6 text-gray-200">{data.overview}</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-6">
              <div>⭐ {data.vote_average?.toFixed(1)}</div>
              <div>
                {isTv
                  ? data.first_air_date
                  : data.release_date}
              </div>
              <div>
                {isTv
                  ? data.episode_run_time?.[0]
                  : data.runtime}{" "}
                min
              </div>
              <div>Status: {data.status}</div>
              <div>
                Language:{" "}
                {data.original_language?.toUpperCase()}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {data.genres?.map((g) => (
                <span
                  key={g.id}
                  className="px-3 py-1 bg-gray-800 rounded-full text-xs"
                >
                  {g.name}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mb-10">
              <button
                onClick={toggleFavorite}
                className={`px-6 py-2 rounded ${
                  isFav()
                    ? "bg-red-500 text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {isFav()
                  ? "Remove from Favorite"
                  : "Add to Favorite"}
              </button>
            </div>
          </div>
        </div>

        {trailerKey && (
          <div className="max-w-5xl mx-auto mt-12">
            <h2 className="text-2xl font-bold mb-4">
              🎞 Trailer
            </h2>
            <div className="relative w-full aspect-video">
              <iframe
                className="w-full h-full rounded-xl"
                src={`https://www.youtube.com/embed/${trailerKey}`}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}

        {cast.length > 0 && (
          <div className="max-w-6xl mx-auto mt-12">
            <h2 className="text-2xl font-bold mb-6">
              🎭 Cast & Actors
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
              {cast.map((actor) => (
                <div key={actor.id} className="text-center">
                  <img
                    src={
                      actor.profile_path
                        ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                        : "https://via.placeholder.com/300x450?text=No+Image"
                    }
                    className="rounded-xl mb-2"
                    alt={actor.name}
                  />
                  <p className="font-semibold text-sm">
                    {actor.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {actor.character}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
