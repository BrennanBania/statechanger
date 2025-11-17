"use client";

import { Album } from "@/lib/types";
import SearchForm from "./SearchForm";
import AlbumList from "./AlbumList";

interface SearchAlbumProps {
  albumList: Album[];
  updateSearchResults: (phrase: string) => void;
}

export default function SearchAlbum({
  albumList,
  updateSearchResults,
}: SearchAlbumProps) {
  return (
    <div className="container">
      <SearchForm onSubmit={updateSearchResults} />
      <AlbumList albumList={albumList} />
    </div>
  );
}
