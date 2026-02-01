import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./Components/Home";
import Movies from "./Components/Movies";
import TvShows from "./Components/TvShows";
import MovieDetails from "./Components/MovieDetails";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Result from "./Components/Result";
import Favorites from "./Components/Favorites";
import Feedback from "./Components/Feedback";
import ForgotPassword from "./Components/ForgotPassword";
import ResetPassword from "./Components/ResetPassword";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, 
    children: [
      { path: "/", element: <Home /> },
      { path: "/movie/:type", element: <Movies /> },
      { path: "/movie/:id/details", element: <MovieDetails /> },
      { path: "/tv/:type", element: <TvShows /> },
      { path: "/tv/:id/details", element: <MovieDetails /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/result/:movieName", element: <Result /> },
      { path: "/favorites", element: <Favorites /> },
      { path: "/feedback", element: <Feedback /> },
      {path:"/forgot-password", element:<ForgotPassword />},
      {path:"/reset-password", element:<ResetPassword />}
    ],
  },
]);


const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
