import { Album } from "@/lib/types";
import albumsData from "@/data/albums.json";

// In-memory storage for albums (reset on server restart)
let albums: Album[] = albumsData as Album[];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const albumId = parseInt(id, 10);
  
  const album = albums.find(a => a.id === albumId);
  if (!album) {
    return Response.json({ error: "Album not found" }, { status: 404 });
  }
  
  return Response.json(album);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const albumId = parseInt(id, 10);
  const body = await request.json();
  
  const index = albums.findIndex(a => a.id === albumId);
  if (index === -1) {
    return Response.json({ error: "Album not found" }, { status: 404 });
  }
  
  albums[index] = {
    ...albums[index],
    ...body,
    id: albumId // Preserve the ID
  };
  
  return Response.json(albums[index]);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const albumId = parseInt(id, 10);
  
  const index = albums.findIndex(a => a.id === albumId);
  if (index === -1) {
    return Response.json({ error: "Album not found" }, { status: 404 });
  }
  
  albums.splice(index, 1);
  return Response.json({ success: true });
}
