import { useState, useEffect } from "react";
import NewsCard from "./components/NewsCard";
import SearchBar from "./components/SearchBar";

function App() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("technology");
  const [category, setCategory] = useState("Technology");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const categories = ["Technology", "Sports", "Business", "Health", "Science"];

const fetchNews = async (append = false) => {
  setLoading(true);
  setError(false);
  try {
    const proxy = "https://api.allorigins.win/raw?url=";
    const apiKey = process.env.REACT_APP_GNEWS_API_KEY;
    const url = `https://gnews.io/api/v4/search?q=${search}&page=${page}&max=10&lang=en&token=${apiKey}`;

    // const apiKey = import.meta.env.VITE_GNEWS_API_KEY;
    // console.log("API KEY:", apiKey); // temporary check


    const res = await fetch(proxy + encodeURIComponent(url));
    const data = await res.json();

    if (data.articles) {
      setArticles(append ? [...articles, ...data.articles] : data.articles);
    } else {
      setArticles([]);
    }
  } catch (err) {
    console.error("Error fetching news:", err);
    setError(true);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchNews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6 transition-all duration-300">
        {/* Header + Theme Toggle */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">📰 News Feed App</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-md bg-gray-800 text-white dark:bg-yellow-400 dark:text-black transition"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Search Bar */}
        <SearchBar value={search} onChange={setSearch} onSearch={() => { setPage(1); fetchNews(); }} />

        {/* Category Buttons */}
        <div className="flex justify-center flex-wrap gap-2 my-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setSearch(cat);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-full border 
                ${cat === category ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200"}
                hover:bg-blue-500 hover:text-white transition`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading/Error/Articles */}
        {loading && <p className="text-center text-lg mt-4">Loading...</p>}
        {error && <p className="text-center text-red-500 mt-4">Something went wrong!</p>}
        {!loading && !error && articles.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No articles found.</p>
        )}

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          {!loading &&
            !error &&
            articles.map((a, i) => <NewsCard key={i} article={a} />)}
        </div>

        {/* Load More Button */}
        {!loading && !error && articles.length > 0 && (
          <div className="flex justify-center my-6">
            <button
              onClick={() => {
                setPage(page + 1);
                fetchNews(true);
              }}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
