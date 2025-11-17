"use client";

import { Album } from "@/lib/types";
import AlbumCard from "./AlbumCard";
import { useRouter } from "next/navigation";

interface AlbumListProps {
  albumList: Album[];
}

export default function AlbumList({ albumList }: AlbumListProps) {
  const router = useRouter();

  const handleAlbumClick = (album: Album, uri: string) => {
    console.log("Selected album:", album.id);
    const path = `${uri}${album.id}`;
    router.push(path);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        flexWrap: "wrap",
        marginTop: "24px",
        padding: "1rem",
      }}
    >
      {albumList.map((album) => (
        <AlbumCard
          key={album.id}
          album={album}
          onClick={handleAlbumClick}
        />
      ))}
    </div>
  );
}
