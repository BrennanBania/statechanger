import { Album } from "@/lib/types";

interface AlbumCardProps {
  album: Album;
  onClick: (album: Album, uri: string) => void;
}

export default function AlbumCard({ album, onClick }: AlbumCardProps) {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src={album.image} className="card-img-top" alt={album.title} />
      <div className="card-body">
        <h5 className="card-title">{album.title}</h5>
        <p className="card-text">{album.description}</p>
        <button
          onClick={() => onClick(album, "/show/")}
          className="btn btn-primary"
        >
          View
        </button>
        <button
          onClick={() => onClick(album, "/edit/")}
          className="btn btn-secondary"
          style={{ marginLeft: "0.5rem" }}
        >
          Edit
        </button>
      </div>
    </div>
  );
}
