import React from "react";
import { Search, X } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search GCC products, models, applications or documents...",
  id = "gcc-search-input",
  label = "Search",
}) {
  return (
    <search className="search-bar">
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <Search size={18} aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          style={{
            border: 0,
            background: "transparent",
            cursor: "pointer",
            display: "inline-flex",
            color: "var(--subtle-text)",
            padding: "0.25rem",
          }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </search>
  );
}
