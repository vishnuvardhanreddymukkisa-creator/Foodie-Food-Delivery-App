import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-box">
      <Search size={19} />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search for dishes, restaurants..." aria-label="Search food" />
      {value && <button aria-label="Clear search" onClick={() => onChange("")}><X size={17} /></button>}
    </div>
  );
}
