export default function NewsCard({ article }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={article.image}
        alt="news"
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">{article.title}</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {article.description}
        </p>
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 dark:text-blue-400 text-sm mt-2 inline-block"
        >
          Read more →
        </a>
      </div>
    </div>
  );
}
