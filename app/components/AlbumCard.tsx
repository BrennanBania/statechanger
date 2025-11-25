"use client";

import { Album } from "@/lib/types";
import { useSession } from "next-auth/react";

interface AlbumCardProps {
  album: Album;
  onClick: (album: Album, uri: string) => void;
}

export default function AlbumCard({ album, onClick }: AlbumCardProps) {
  const { data: session } = useSession();
  const isAdmin = session?.user?.role === "admin";
  const isLoggedIn = !!session;

  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src={album.image} className="card-img-top" alt={album.title} />
      <div className="card-body">
        <h5 className="card-title">{album.title}</h5>
        <p className="card-text">{album.description}</p>
        {isLoggedIn && (
          <button
            onClick={() => onClick(album, "/show/")}
            className="btn btn-primary"
          >
            View
          </button>
        )}
        {isAdmin && (
          <button
            onClick={() => onClick(album, "/edit/")}
            className="btn btn-secondary"
            style={{ marginLeft: "0.5rem" }}
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}
