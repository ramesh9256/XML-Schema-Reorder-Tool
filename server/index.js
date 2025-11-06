/*   for single file upload */


// import express from "express";
// import multer from "multer";
// import cors from "cors";
// import fs from "fs-extra";
// import path from "path";
// import { reorderXml } from "./reorder.js";

// const app = express();
// app.use(cors());
// app.use(express.json());

// const upload = multer({ dest: "server/uploads/" });
// const OUTPUT_DIR = "server/outputs";
// await fs.ensureDir(OUTPUT_DIR);

// app.post("/api/reorder", upload.single("xmlFile"), async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No XML file uploaded" });

//     const inputPath = req.file.path;
//     const outputPath = path.join(OUTPUT_DIR, `reordered-${Date.now()}.xml`);

//     reorderXml(inputPath, outputPath);

//     return res.download(outputPath, "reordered.xml", err => {
//       if (err) console.error("Download error:", err);
//       fs.remove(inputPath);
//       fs.remove(outputPath);
//     });
//   } catch (err) {
//     console.error("❌ Backend Error:", err.message);
//     res.status(500).json({ error: "Error processing XML" });
//   }
// });

// app.listen(4000, () => console.log("✅ Server running on http://localhost:4000"));






/*   for multiple files upload  */



// import express from "express";
// import multer from "multer";
// import cors from "cors";
// import fs from "fs-extra";
// import path from "path";
// import archiver from "archiver";
// import { reorderXml } from "./reorder.js";

// const app = express();
// app.use(cors());
// app.use(express.json());

// const upload = multer({ dest: "server/uploads/" });
// const OUTPUT_DIR = "server/outputs";
// await fs.ensureDir(OUTPUT_DIR);

// /**
//  * ✅ Accept folder (multiple XML files)
//  */
// app.post("/api/reorder", upload.array("xmlFiles"), async (req, res) => {
//   try {
//     if (!req.files || req.files.length === 0)
//       return res.status(400).json({ error: "No XML files uploaded" });

//     const zipPath = path.join(OUTPUT_DIR, `reordered-${Date.now()}.zip`);
//     const output = fs.createWriteStream(zipPath);
//     const archive = archiver("zip", { zlib: { level: 9 } });

//     archive.pipe(output);

//     for (const file of req.files) {
//       const inputPath = file.path;
//       const reorderedPath = path.join(OUTPUT_DIR, `reordered-${file.originalname}`);
//       reorderXml(inputPath, reorderedPath);

//       archive.file(reorderedPath, { name: `reordered-${file.originalname}` });

//       // Clean temp input after use
//       await fs.remove(inputPath);
//     }

//     await archive.finalize();

//     output.on("close", async () => {
//       console.log("✅ All files reordered and zipped");
//       res.download(zipPath, "reordered-files.zip", async (err) => {
//         if (err) console.error("Download error:", err);
//         await fs.remove(zipPath);
//         await fs.emptyDir(OUTPUT_DIR); // clean old files
//       });
//     });
//   } catch (err) {
//     console.error("❌ Backend Error:", err.message);
//     res.status(500).json({ error: "Error processing XML files" });
//   }
// });

// app.listen(4000, () => console.log("✅ Server running on http://localhost:4000"));





/* other code  */

import express from "express";
import multer from "multer";
import fs from "fs-extra";
import path from "path";
import cors from "cors";
import AdmZip from "adm-zip";
import { reorderXml } from "./reorder.js";

const app = express();
app.use(cors());

const upload = multer({ dest: "server/uploads/" });
const OUTPUT_DIR = "server/outputs";
await fs.ensureDir(OUTPUT_DIR);

app.post("/api/reorder-folder", upload.single("xmlFolder"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const inputPath = req.file.path;
    const tempDir = path.join("server/temp", Date.now().toString());
    const outputZip = path.join(OUTPUT_DIR, `reordered-${Date.now()}.zip`);
    await fs.ensureDir(tempDir);

    // 🧩 If zip, extract it — else copy single file
    if (req.file.originalname.endsWith(".zip")) {
      const zip = new AdmZip(inputPath);
      zip.extractAllTo(tempDir, true);
    } else {
      await fs.copy(inputPath, path.join(tempDir, req.file.originalname));
    }

    // 🔄 Process all .xml files
    const xmlFiles = (await fs.readdir(tempDir)).filter(f => f.endsWith(".xml"));
    for (const file of xmlFiles) {
      const filePath = path.join(tempDir, file);
      await reorderXml(filePath, filePath);
    }

    // 📦 Create new zip
    const zipOut = new AdmZip();
    zipOut.addLocalFolder(tempDir);
    zipOut.writeZip(outputZip);

    res.download(outputZip, "reordered_output.zip", async () => {
      await fs.remove(inputPath);
      await fs.remove(tempDir);
      await fs.remove(outputZip);
    });

    console.log(`✅ Processed ${xmlFiles.length} XML files successfully.`);
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: "Processing failed" });
  }
});

app.listen(4000, () =>
  console.log("✅ Server running on http://localhost:4000")
);
