import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  try {
    const bookDir = path.join(process.cwd(), 'book');
    if (!fs.existsSync(bookDir)) {
      return res.status(200).json({ books: [] });
    }

    const files = fs
      .readdirSync(bookDir)
      .filter((file) => file.toLowerCase().endsWith('.pdf'))
      .sort((a, b) => a.localeCompare(b, 'id'));

    return res.status(200).json({ books: files });
  } catch (err) {
    return res.status(500).json({ error: 'Gagal membaca folder book', books: [] });
  }
}
