import { Album } from "@/lib/types";
import albumsData from "@/data/albums.json";

// In-memory storage for albums (reset on server restart)
let albums: Album[] = albumsData as Album[];

export async function GET() {
  return Response.json(albums);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  // Generate new ID based on current max ID
  const newId = albums.length > 0 ? Math.max(...albums.map(a => a.id)) + 1 : 0;
  
  const newAlbum: Album = {
    id: newId,
    ...body,
    tracks: body.tracks || []
  };
  
  albums.push(newAlbum);
  return Response.json(newAlbum, { status: 201 });
}
