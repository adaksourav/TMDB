import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { IoChevronDown, IoMenu, IoClose } from "react-icons/io5";

const Navbar = () => {
  const [movieOpen, setMovieOpen] = useState(false);
  const [tvOpen, setTvOpen] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMovieOpen, setMobileMovieOpen] = useState(false);
  const [mobileTvOpen, setMobileTvOpen] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const movieRef = useRef(null);
  const tvRef = useRef(null);


  useEffect(() => {
    const close = (e) => {
      if (
        movieRef.current &&
        !movieRef.current.contains(e.target) &&
        tvRef.current &&
        !tvRef.current.contains(e.target)
      ) {
        setMovieOpen(false);
        setTvOpen(false);
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [mobileOpen]);

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
      setCurrentUser(JSON.parse(localStorage.getItem("currentUser")));
    };

    syncAuth();

    window.addEventListener("storage", syncAuth);
    window.addEventListener("auth-change", syncAuth);

    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("auth-change", syncAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setCurrentUser(null);
    window.location.reload();
    window.dispatchEvent(new Event("auth-change"));
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-black via-gray-900 to-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="../src/images/logo.png" alt="logo" className="h-10" />
          <span className="text-xl font-bold tracking-wide">
            AdakMovieDB
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <div ref={movieRef} className="relative">
            <button
              onClick={() => {
                setMovieOpen(!movieOpen);
                setTvOpen(false);
              }}
              className="flex items-center gap-1 hover:text-indigo-400"
            >
              Movies
              <IoChevronDown
                className={`transition-transform ${movieOpen ? "rotate-180" : ""}`}
              />
            </button>

            {movieOpen && (
              <div className="absolute top-full left-0 mt-3 w-44 bg-gray-900 rounded-lg shadow-xl overflow-hidden">
                <Link to="/movie/popular" className="block px-4 py-3 hover:bg-gray-800">Popular</Link>
                <Link to="/movie/upcoming" className="block px-4 py-3 hover:bg-gray-800">Upcoming</Link>
                <Link to="/movie/top_rated" className="block px-4 py-3 hover:bg-gray-800">Top Rated</Link>
              </div>
            )}
          </div>

          <div ref={tvRef} className="relative">
            <button
              onClick={() => {
                setTvOpen(!tvOpen);
                setMovieOpen(false);
              }}
              className="flex items-center gap-1 hover:text-indigo-400"
            >
              TV Shows
              <IoChevronDown
                className={`transition-transform ${tvOpen ? "rotate-180" : ""}`}
              />
            </button>

            {tvOpen && (
              <div className="absolute top-full left-0 mt-3 w-44 bg-gray-900 rounded-lg shadow-xl overflow-hidden">
                <Link to="/tv/popular" className="block px-4 py-3 hover:bg-gray-800">Popular</Link>
                <Link to="/tv/top_rated" className="block px-4 py-3 hover:bg-gray-800">Top Rated</Link>
              </div>
            )}
          </div>

          {isLoggedIn && (
            <Link to="/favorites" className="hover:text-indigo-400">
              Favorites
            </Link>
          )}

          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <span className="text-sm text-gray-300">
                  Hi, {currentUser?.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2 rounded-full bg-green-600 hover:bg-green-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          className="lg:hidden text-2xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <IoClose /> : <IoMenu />}
        </button>
      </div>

      <div className={`fixed inset-0 z-40 lg:hidden transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />

        <div className="absolute left-0 top-[72px] w-full h-full bg-black px-6 py-6">
          <div className="flex flex-col gap-6 text-lg font-medium">
            <button
              onClick={() => setMobileMovieOpen(!mobileMovieOpen)}
              className="flex justify-between items-center"
            >
              Movies
              <IoChevronDown className={`transition-transform ${mobileMovieOpen ? "rotate-180" : ""}`} />
            </button>

            {mobileMovieOpen && (
              <div className="ml-4 flex flex-col gap-3 text-sm text-gray-300">
                <Link to="/movie/popular" onClick={() => setMobileOpen(false)}>Popular</Link>
                <Link to="/movie/upcoming" onClick={() => setMobileOpen(false)}>Upcoming</Link>
                <Link to="/movie/top_rated" onClick={() => setMobileOpen(false)}>Top Rated</Link>
              </div>
            )}

            <button
              onClick={() => setMobileTvOpen(!mobileTvOpen)}
              className="flex justify-between items-center"
            >
              TV Shows
              <IoChevronDown className={`transition-transform ${mobileTvOpen ? "rotate-180" : ""}`} />
            </button>

            {mobileTvOpen && (
              <div className="ml-4 flex flex-col gap-3 text-sm text-gray-300">
                <Link to="/tv/popular" onClick={() => setMobileOpen(false)}>Popular</Link>
                <Link to="/tv/top_rated" onClick={() => setMobileOpen(false)}>Top Rated</Link>
              </div>
            )}

            {isLoggedIn && (
              <Link to="/favorites" onClick={() => setMobileOpen(false)}>
                Favorites
              </Link>
            )}

            <div className="flex flex-col gap-3 mt-6">
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  className="w-full py-3 rounded-lg bg-red-600 text-center"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-3 rounded-lg bg-indigo-600 text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-3 rounded-lg bg-green-600 text-center"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
