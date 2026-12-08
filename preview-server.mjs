import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const previewDir = path.join(__dirname, "preview");
const publicImagesDir = path.join(__dirname, "public", "images");
const artifactDir =
  "C:\\Users\\anshu\\.gemini\\antigravity\\brain\\2211c42d-77a1-42d8-826a-bc381e2332a6";

const IMAGE_MAP = {
  "hero-lilsky.jpg": "lilsky_hero_editorial_1796758451791.jpg",
  "col-play.jpg": "lilsky_play_editorial_1796758456556.jpg",
  "col-create.jpg": "lilsky_create_flatlay_1796758450441.jpg",
  "col-imagine.jpg": "lilsky_imagine_play_tent_1796758472099.jpg",
  "col-custom.jpg": "lilsky_custom_gift_box_1796758469879.jpg",
  "col-everyday.jpg": "lilsky_everyday_collection_1796758470880.jpg",
  "col-celebrate.jpg": "lilsky_celebrate_collection_1796758471905.jpg",
  "artisan-story.jpg": "lilsky_artisan_hands_stitching_1796758471263.jpg",
};

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
};

const PORT = Number(process.env.PORT || 4040);

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`);
  const pathname = url.pathname;

  if (pathname.startsWith("/images/")) {
    const fileName = path.basename(pathname);
    const localImg = path.join(publicImagesDir, fileName);
    if (fs.existsSync(localImg)) {
      return sendFile(res, localImg);
    }
    const mapped = IMAGE_MAP[fileName];
    if (mapped) {
      const artifactImg = path.join(artifactDir, mapped);
      if (fs.existsSync(artifactImg)) {
        return sendFile(res, artifactImg);
      }
    }
    res.writeHead(404);
    return res.end("Image not found");
  }

  let targetFile = "index.html";
  if (pathname === "/" || pathname === "/index.html") targetFile = "index.html";
  else if (pathname === "/story" || pathname === "/story.html") targetFile = "story.html";
  else if (pathname === "/collections" || pathname === "/collections.html")
    targetFile = "collections.html";
  else if (pathname.startsWith("/collections/")) {
    targetFile = "collection.html";
  } else if (pathname === "/collection.html") {
    targetFile = "collection.html";
  } else if (pathname === "/mission" || pathname === "/mission.html")
    targetFile = "mission.html";
  else if (pathname === "/contact" || pathname === "/contact.html")
    targetFile = "contact.html";
  else targetFile = pathname.replace(/^\/+/, "");

  const fullPath = path.normalize(path.join(previewDir, targetFile));
  if (!fullPath.startsWith(previewDir) || !fs.existsSync(fullPath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not found");
  }

  return sendFile(res, fullPath);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`LILSKY preview server running at http://localhost:${PORT}`);
});
