"use client";

import { useState, useEffect } from "react";
import { Album } from "@/lib/types";
import SearchAlbum from "./components/SearchAlbum";

export default function Page() {
  const [albumList, setAlbumList] = useState<Album[]>([]);
  const [searchPhrase, setSearchPhrase] = useState("");

  const loadAlbums = async () => {
    const response = await fetch("/api/albums");
    const data = await response.json();
    console.log("Fetched albums:", data);
    setAlbumList(data);
  };

  useEffect(() => {
    loadAlbums();
  }, []);

  const updateSearchResults = (phrase: string) => {
    setSearchPhrase(phrase);
  };

  const renderedList = albumList.filter((album) => {
    if (
      (album.description ?? "").toLowerCase().includes(searchPhrase.toLowerCase()) ||
      (album.title ?? "").toLowerCase().includes(searchPhrase.toLowerCase()) ||
      searchPhrase === ""
    ) {
      return true;
    }
    return false;
  });

  return (
    <main>
      <h1 style={{ padding: "1rem" }}>Brennan Bania's Album List</h1>
      <SearchAlbum
        albumList={renderedList}
        updateSearchResults={updateSearchResults}
      />
      {albumList.length === 0 && <p style={{ padding: "1rem" }}>Loading albums...</p>}
    </main>
  );
}
