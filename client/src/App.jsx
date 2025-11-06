/* for single file upload  */


// import { useState } from "react";

// function App() {
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!file) return alert("Please select a file first!");
//     setLoading(true);
//     setMessage("");

//     const formData = new FormData();
//     formData.append("xmlFile", file);

//     try {
//       const response = await fetch("http://localhost:4000/api/reorder", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         const err = await response.text();
//         throw new Error(err);
//       }

//       // ✅ Trigger download
//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "reordered.xml";
//       document.body.appendChild(a);
//       a.click();
//       a.remove();

//       setMessage("✅ File reordered successfully!");
//     } catch (error) {
//       console.error("Error:", error);
//       setMessage("❌ " + error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-800">
//       <h1 className="text-2xl font-semibold mb-6">Form15CA XML Reorder Tool</h1>

//       <form
//         onSubmit={handleUpload}
//         className="p-6 bg-white shadow rounded-lg w-96 text-center"
//       >
//         <input
//           type="file"
//           accept=".xml"
//           onChange={(e) => setFile(e.target.files[0])}
//           className="mb-4 border p-2 w-full"
//         />
//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
//         >
//           {loading ? "Processing..." : "Upload & Reorder"}
//         </button>
//       </form>

//       {message && <p className="mt-4 text-sm">{message}</p>}
//     </div>
//   );
// }

// export default App;




/* for multiple files upload  */


// import { useState } from "react";

// function App() {
//   const [files, setFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!files.length) return alert("Please select at least one XML file!");
//     setLoading(true);
//     setMessage("");

//     const formData = new FormData();
//     for (const file of files) formData.append("xmlFiles", file);

//     try {
//       const response = await fetch("http://localhost:4000/api/reorder", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) throw new Error(await response.text());

//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "reordered-files.zip";
//       document.body.appendChild(a);
//       a.click();
//       a.remove();

//       setMessage("✅ All XML files reordered and downloaded as ZIP!");
//     } catch (error) {
//       console.error("Error:", error);
//       setMessage("❌ " + error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-gray-800">
//       <h1 className="text-2xl font-semibold mb-6">Form15CA XML Folder Reorder Tool</h1>

//       <form onSubmit={handleUpload} className="p-6 bg-white shadow rounded-lg w-96 text-center">
//         <input
//           type="file"
//           webkitdirectory="true"
//           directory="true"
//           multiple
//           accept=".xml"
//           onChange={(e) => setFiles([...e.target.files])}
//           className="mb-4 border p-2 w-full"
//         />
//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full"
//         >
//           {loading ? "Processing..." : "Upload Folder & Reorder"}
//         </button>
//       </form>

//       {message && <p className="mt-4 text-sm">{message}</p>}
//     </div>
//   );
// }

// export default App;




/* other code  */


import { useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, Loader2, CheckCircle2, XCircle } from "lucide-react";

export default function App() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file or zip folder!");

    setLoading(true);
    setMessage("");

    const formData = new FormData();
    formData.append("xmlFolder", file);

    try {
      const res = await fetch("http://localhost:4000/api/reorder-folder", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error(await res.text());
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "reordered_output.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();

      setMessage("✅ Folder processed successfully!");
    } catch (err) {
      setMessage("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 text-gray-800 p-6">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md text-center border border-gray-100"
      >
        <h1 className="text-2xl font-bold mb-4 text-blue-700">XML Schema Reorder Tool</h1>
        <p className="text-gray-500 mb-6">Upload individual XML files or a ZIP folder of XMLs</p>

        <form onSubmit={handleUpload} className="space-y-4">
          <motion.label
            htmlFor="fileUpload"
            whileHover={{ scale: 1.03 }}
            className="flex flex-col items-center justify-center border-2 border-dashed border-blue-400 rounded-xl p-6 cursor-pointer bg-blue-50 hover:bg-blue-100 transition"
          >
            <UploadCloud className="w-10 h-10 text-blue-500 mb-2" />
            <p className="text-blue-600 font-medium">Click to choose file/folder (ZIP)</p>
            <input
              id="fileUpload"
              type="file"
              accept=".xml,.zip"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </motion.label>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-3 rounded-xl shadow hover:bg-blue-700 transition"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-5 h-5 mr-2" /> Processing...
              </>
            ) : (
              "Upload & Reorder"
            )}
          </button>
        </form>

        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-4 flex items-center justify-center gap-2 ${
              message.startsWith("✅")
                ? "text-green-600"
                : message.startsWith("❌")
                ? "text-red-600"
                : "text-gray-700"
            }`}
          >
            {message.startsWith("✅") && <CheckCircle2 className="w-5 h-5" />}
            {message.startsWith("❌") && <XCircle className="w-5 h-5" />}
            {message}
          </motion.p>
        )}
      </motion.div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-gray-500 text-sm"
      >
        Built with ❤️ by Flookup
      </motion.footer>
    </div>
  );
}
