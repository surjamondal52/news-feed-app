export default function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="flex justify-center my-4">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search news..."
        className="border rounded-l-md px-4 py-2 w-64 focus:outline-none dark:bg-gray-800 dark:text-white"
      />
      <button
        onClick={onSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
}
