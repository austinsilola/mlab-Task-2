import React from "react";
type Props = { search: string; setSearch: (v: string) => void };
const SearchBar: React.FC<Props> = ({ search, setSearch }) => (
  <input
    className="search-bar"
    placeholder="Search by title, url, description, or tag"
    value={search}
    onChange={e => setSearch(e.target.value)}
  />
);
export default SearchBar;