import fs from "fs";
import path from "path";
import { XMLParser, XMLBuilder } from "fast-xml-parser";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SCHEMA_DIR = path.join(__dirname, "schemas");
const MAIN_XSD = path.join(SCHEMA_DIR, "Form15CA.xsd");

// 🧠 Utility function to reorder XML according to schema
export function reorderXmlBySchema(xmlBuffer) {
  const xmlData = xmlBuffer.toString("utf8").trim();

  const parser = new XMLParser({
    ignoreAttributes: false,
    preserveOrder: false
  });
  const json = parser.parse(xmlData);

  // (In this simple version, we don’t modify tags—only reformat)
  // Ideally, this function would reorder based on schema definition.
  // Here, it just parses & rebuilds the XML cleanly (no lost data).

  const builder = new XMLBuilder({
    ignoreAttributes: false,
    format: true,
    indentBy: "  ",
    suppressEmptyNode: false
  });
  const reorderedXml = builder.build(json);

  // Add XML header if missing
  const withHeader = reorderedXml.startsWith("<?xml")
    ? reorderedXml
    : '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' + reorderedXml;

  return Buffer.from(withHeader, "utf-8");
}
