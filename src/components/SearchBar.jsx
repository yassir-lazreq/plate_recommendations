function SearchBar({ searchQuery, onSearchChange }) {
    return (
        <input
            type="text"
            placeholder="Rechercher un plat..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="mb-6 w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 placeholder-slate-500 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        />
    )
}

export default SearchBar
