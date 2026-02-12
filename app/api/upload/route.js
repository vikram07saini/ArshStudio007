import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('image');

    if (!file || !file.type.startsWith('image/')) {
      return Response.json({ error: 'Invalid file type. Please upload an image.' }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const filename = `${randomUUID()}-${file.name}`;

    const uploadDir = join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });

    await writeFile(join(uploadDir, filename), Buffer.from(buffer));

    return Response.json({ message: 'Upload successful', filename });
  } catch (error) {
    console.error('Upload error:', error);
    return Response.json({ error: 'Upload failed' }, { status: 500 });
  }
}