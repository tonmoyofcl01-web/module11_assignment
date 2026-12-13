import express from "express";
import multer from "multer";
import path from "path";

const app = express();
const PORT = 3000;

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    console.log("No file uploaded.");
    return res.status(400).send("No file uploaded.");
  }

  console.log("Single file uploaded successfully!");

  res.send(`File uploaded successfully: ${req.file.filename}`);
});

app.post("/upload-multiple", upload.array("files", 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    console.log("No files uploaded.");
    return res.status(400).send("No files uploaded.");
  }

  console.log("Multiple files uploaded successfully!");

  res.send(`${req.files.length} files uploaded successfully!`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
