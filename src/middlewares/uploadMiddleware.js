import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = "./src/public/uploads";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${unique}${ext}`);
  },
});

/**
 * Dynamic file filter
 * You can allow images/videos/pdfs selectively per route
 */
export const fileFilter = (allowedMimes) => (req, file, cb) => {
  if (allowedMimes.includes(file.mimetype)) cb(null, true);
  else cb(new Error(`File type not allowed: ${file.mimetype}`), false);
};

// Base upload (use in routes)
export const upload = multer({
  storage,
  fileFilter: fileFilter([
    "image/jpeg",
    "image/png",
    "image/webp",
    "video/mp4",
    "application/pdf",
  ]),
});

export const imageUpload = multer({
  storage,
  fileFilter: fileFilter(["image/jpeg", "image/png", "image/webp"]),
});

export const videoUpload = multer({
  storage,
  fileFilter: fileFilter(["video/mp4"]),
});

export const pdfUpload = multer({
  storage,
  fileFilter: fileFilter(["application/pdf"]),
});
