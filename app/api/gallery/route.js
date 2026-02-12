import { readdir } from 'fs/promises';
import { join } from 'path';

export async function GET() {
  try {
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    const files = await readdir(uploadDir);
    const images = files.filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
    return Response.json({ images });
  } catch (error) {
    console.error('Error reading uploads directory:', error);
    return Response.json({ images: [] });
  }
}