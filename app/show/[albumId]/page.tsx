"use client";

import { Album } from "@/lib/types";
import { get } from "@/lib/apiClient";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function OneAlbumPage() {
  const router = useRouter();
  const params = useParams();
  const albumId = params?.albumId as string;

  const [album, setAlbum] = useState<Album | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!albumId) return;

    (async () => {
      try {
        const res = await get<Album>(`/albums/${albumId}`);
        setAlbum(res);
      } catch (error) {
        console.error("Failed to load album:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, [albumId]);

  if (loading) return <div style={{ padding: "1rem" }}>Loading...</div>;
  if (!album) return <div style={{ padding: "1rem" }}>Album not found</div>;

  return (
    <main style={{ padding: "1rem" }}>
      <h1>{album.title}</h1>
      <div className="row">
        <div className="col-md-4">
          <img
            src={album.image}
            alt={album.title}
            style={{ maxWidth: "100%", borderRadius: "8px" }}
          />
        </div>
        <div className="col-md-8">
          <p>
            <strong>Artist:</strong> {album.artist}
          </p>
          <p>
            <strong>Year:</strong> {album.year}
          </p>
          <p>
            <strong>Description:</strong> {album.description}
          </p>

          <button
            onClick={() => router.push("/")}
            className="btn btn-primary"
          >
            Back to Home
          </button>
          <button
            onClick={() => router.push(`/edit/${album.id}`)}
            className="btn btn-secondary"
            style={{ marginLeft: "0.5rem" }}
          >
            Edit
          </button>
        </div>
      </div>
    </main>
  );
}
