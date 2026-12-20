import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const MIME_MAP: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ogg': 'video/ogg',
  '.mov': 'video/quicktime',
};

function servePublicVideosPlugin(): Plugin {
  return {
    name: 'serve-public-videos',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = (req.url || '').split('?')[0];
        if (!rawUrl.startsWith('/Video/') && !rawUrl.startsWith('/videos/')) {
          return next();
        }

        const decodedPath = decodeURIComponent(rawUrl);
        const publicDir = path.resolve(process.cwd(), 'public');
        const filePath = path.resolve(publicDir, `.${decodedPath}`);

        // Chống path traversal ra ngoài public/
        if (!filePath.startsWith(publicDir) || !fs.existsSync(filePath)) {
          return next();
        }

        const stat = fs.statSync(filePath);
        if (!stat.isFile()) return next();

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_MAP[ext] || 'application/octet-stream';
        const total = stat.size;
        const range = req.headers.range;

        res.setHeader('Accept-Ranges', 'bytes');
        res.setHeader('Content-Type', contentType);

        if (range) {
          const match = /bytes=(\d*)-(\d*)/.exec(range);
          const start = match && match[1] ? parseInt(match[1], 10) : 0;
          const end = match && match[2] ? parseInt(match[2], 10) : total - 1;
          const safeEnd = Math.min(end, total - 1);

          if (start > safeEnd || start >= total) {
            res.statusCode = 416;
            res.setHeader('Content-Range', `bytes */${total}`);
            return res.end();
          }

          res.statusCode = 206;
          res.setHeader('Content-Range', `bytes ${start}-${safeEnd}/${total}`);
          res.setHeader('Content-Length', safeEnd - start + 1);

          if (req.method === 'HEAD') return res.end();
          fs.createReadStream(filePath, { start, end: safeEnd }).pipe(res);
          return;
        }

        res.statusCode = 200;
        res.setHeader('Content-Length', total);
        if (req.method === 'HEAD') return res.end();
        fs.createReadStream(filePath).pipe(res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), servePublicVideosPlugin()],
  server: {
    port: 5199,
    watch: {
      ignored: ['**/public/Video/**', '**/public/videos/**'],
    },
  },
});
