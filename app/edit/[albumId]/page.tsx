"use client";

import { get, put, post } from "@/lib/apiClient";
import { Album, Track } from "@/lib/types";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function EditAlbumPage() {
  const router = useRouter();
  const params = useParams();
  const albumId = params?.albumId; // undefined under /new

  const defaultAlbum: Album = {
    id: 0,
    title: "",
    artist: "",
    description: "",
    year: 0,
    image: "",
    tracks: [] as Track[],
  };

  const [album, setAlbum] = useState(defaultAlbum);

  // Load album only when editing
  useEffect(() => {
    if (!albumId) return; // creation mode
    (async () => {
      const res = await get<Album>(`/albums/${albumId}`);
      setAlbum(res);
    })();
  }, [albumId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = albumId ? "PUT" : "POST";
    const url = albumId ? `/api/albums/${albumId}` : `/api/albums`;
    
    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(album),
      });
      router.push("/");
    } catch (error) {
      console.error("Failed to save album:", error);
    }
  };

  const onChange = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setAlbum((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <main style={{ padding: "1rem" }}>
      <h1>{albumId ? "Edit Album" : "Create Album"}</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            className="form-control"
            id="title"
            placeholder="Album Title"
            value={album.title}
            onChange={onChange("title")}
          />
        </div>

        <div className="form-group">
          <label htmlFor="artist">Artist</label>
          <input
            type="text"
            className="form-control"
            id="artist"
            placeholder="Artist"
            value={album.artist}
            onChange={onChange("artist")}
          />
        </div>

        <div className="form-group">
          <label htmlFor="year">Year</label>
          <input
            type="text"
            className="form-control"
            id="year"
            placeholder="Year"
            value={album.year}
            onChange={onChange("year")}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            className="form-control"
            id="description"
            placeholder="Description"
            value={album.description}
            onChange={onChange("description")}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="image">Image URL</label>
          <input
            type="text"
            className="form-control"
            id="image"
            placeholder="Image URL"
            value={album.image}
            onChange={onChange("image")}
          />
        </div>

        <div style={{ marginTop: "1rem" }}>
          <button type="submit" className="btn btn-primary">
            {albumId ? "Update" : "Save"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ marginLeft: "0.5rem" }}
            onClick={() => router.push("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
}
