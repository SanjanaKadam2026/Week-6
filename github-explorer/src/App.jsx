import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import RepoDetails from "./pages/RepoDetails";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/:username" element={<Profile />} />
          <Route
            path="/repo/:owner/:repo"
            element={<RepoDetails />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <footer className="footer">
          <p>
            GitHub Explorer · Built with React JS and the GitHub API
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
