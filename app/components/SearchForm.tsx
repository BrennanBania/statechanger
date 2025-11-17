"use client";

import { useState } from "react";

interface SearchFormProps {
  onSubmit: (phrase: string) => void;
}

export default function SearchForm({ onSubmit }: SearchFormProps) {
  const [searchPhrase, setSearchPhrase] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phrase = e.target.value;
    setSearchPhrase(phrase);
    onSubmit(phrase);
  };

  return (
    <div className="container" style={{ padding: "1rem" }}>
      <div className="form-group">
        <label htmlFor="searchInput">Search Albums</label>
        <input
          type="text"
          className="form-control"
          id="searchInput"
          placeholder="Search by title or description..."
          value={searchPhrase}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
