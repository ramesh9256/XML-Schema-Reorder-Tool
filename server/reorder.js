
/* for single file upload */





// import fs from "fs";

// /**
//  * ✅ Text-safe XML reorder
//  * - Reorders child tags inside specific sections
//  * - Keeps formatting, spacing, indentation, and zeros identical
//  * - Does NOT add even a single blank line
//  */

// export function reorderXml(inputPath, outputPath) {
//   try {
//     let xml = fs.readFileSync(inputPath, "utf8");
//     xml = xml.replace(/\r\n/g, "\n"); // normalize line endings

//     // ✅ Schema-defined order for main sections
//     const schemaOrders = {
//       RemitterDetls: [
//         "NameRemitter",
//         "PAN",
//         "Tan",
//         "RemitterAddrs",
//         "EmailRemitter",
//         "PhoneRemitter",
//         "Status",
//         "PrincPlcBusRemter",
//         "DomesticFlg",
//       ],
//       RemitteeDetls: [
//         "NameRemittee",
//         "PanRemittee",
//         "StatusRemittee",
//         "RemitteeAddrs",
//         "PrincPlcBusRemtee",
//       ],
//       RemittanceDetls: [
//         "NameBankCode",
//         "BranchName",
//         "PropDateRem",
//         "NatureRemCategory",
//         "BsrCode",
//         "CountryRemMadeSecb",
//         "CurrencySecbCode",
//         "AmtPayForgnRem",
//         "AmtPayIndRem",
//         "TaxPayGrossSecb",
//         "RevPurCategory",
//         "RevPurCode",
//       ],
//       DTAADetails: [
//         "TaxResidCert",
//         "RelevantDtaa",
//         "RelevantArtDtaa",
//         "TaxIncDtaa",
//         "TaxLiablDtaa",
//         "RemForRoyFlg",
//         "ArtDtaa",
//         "RateTdsADtaa",
//         "RemAcctBusIncFlg",
//         "RemOnCapGainFlg",
//         "OtherRemDtaa",
//         "TaxIndDtaaFlg",
//         "RelArtDetlDDtaa",
//       ],
//       TDSDetails: [
//         "AmtPayForgnTds",
//         "AmtPayIndianTds",
//         "RateTdsSecbFlg",
//         "RateTdsSecB",
//         "ActlAmtTdsForgn",
//         "DednDateTds",
//       ],
//       Declaration: [
//         "LandlordName",
//         "StyledName",
//         "I_We",
//         "VerificationDate",
//         "VerDesignation",
//         "VerificationPlace",
//       ],
//     };

//     // ✅ Apply reordering to each section
//     for (const [section, order] of Object.entries(schemaOrders)) {
//       const regex = new RegExp(
//         `<ns5:${section}>([\\s\\S]*?)<\\/ns5:${section}>`,
//         "g"
//       );
//       xml = xml.replace(regex, (match, inner) =>
//         reorderBlock(inner, order, section)
//       );
//     }

//     // ✅ Clean up — remove blank lines (extra newlines between tags)
//     xml = xml.replace(/\n{2,}/g, "\n"); // collapse consecutive newlines
//     xml = xml
//       .split("\n")
//       .map(line => line.replace(/\s+$/, "")) // remove trailing spaces
//       .join("\n");

//     fs.writeFileSync(outputPath, xml, "utf8");
//     console.log("✅ XML reordered perfectly (no blank lines, same structure)");
//   } catch (err) {
//     console.error("❌ reorderXml Error:", err.message);
//     fs.writeFileSync(outputPath, "<error>Reorder failed</error>");
//   }
// }

// /**
//  * 🧠 Reorders tags inside a specific section
//  */
// function reorderBlock(blockText, orderArray, blockName) {
//   const tagPattern = /<ns5:([A-Za-z0-9_]+)>([\s\S]*?)<\/ns5:\1>/g;
//   const tags = [];
//   let match;

//   while ((match = tagPattern.exec(blockText)) !== null) {
//     tags.push({ name: match[1], content: match[0] });
//   }

//   if (tags.length === 0) {
//     return `<ns5:${blockName}>${blockText}</ns5:${blockName}>`;
//   }

//   // Sort based on schema order
//   const sorted = [...tags].sort((a, b) => {
//     const ai = orderArray.indexOf(a.name);
//     const bi = orderArray.indexOf(b.name);
//     if (ai === -1 && bi === -1) return 0;
//     if (ai === -1) return 1;
//     if (bi === -1) return -1;
//     return ai - bi;
//   });

//   // Preserve original indentation
//   const indentMatch = blockText.match(/^\s+/);
//   const indent = indentMatch ? indentMatch[0] : "  ";

//   // ✅ Build block without any extra blank lines
//   const rebuilt = sorted.map(t => indent + t.content.trim()).join("\n");

//   return `<ns5:${blockName}>\n${rebuilt}\n${indent}</ns5:${blockName}>`;
// }





/* for multiple files upload  */



// import fs from "fs";

// /**
//  * ✅ Reorder XML tags exactly as per schema order
//  * Preserves formatting and avoids extra blank lines
//  */
// export function reorderXml(inputPath, outputPath) {
//   try {
//     let xml = fs.readFileSync(inputPath, "utf8");
//     xml = xml.replace(/\r\n/g, "\n"); // normalize

//     const schemaOrders = {
//       RemitterDetls: [
//         "NameRemitter",
//         "PAN",
//         "Tan",
//         "RemitterAddrs",
//         "EmailRemitter",
//         "PhoneRemitter",
//         "Status",
//         "PrincPlcBusRemter",
//         "DomesticFlg",
//       ],
//       RemitteeDetls: [
//         "NameRemittee",
//         "PanRemittee",
//         "StatusRemittee",
//         "RemitteeAddrs",
//         "PrincPlcBusRemtee",
//       ],
//       RemittanceDetls: [
//         "NameBankCode",
//         "BranchName",
//         "PropDateRem",
//         "NatureRemCategory",
//         "BsrCode",
//         "CountryRemMadeSecb",
//         "CurrencySecbCode",
//         "AmtPayForgnRem",
//         "AmtPayIndRem",
//         "TaxPayGrossSecb",
//         "RevPurCategory",
//         "RevPurCode",
//       ],
//       DTAADetails: [
//         "TaxResidCert",
//         "RelevantDtaa",
//         "RelevantArtDtaa",
//         "TaxIncDtaa",
//         "TaxLiablDtaa",
//         "RemForRoyFlg",
//         "ArtDtaa",
//         "RateTdsADtaa",
//         "RemAcctBusIncFlg",
//         "RemOnCapGainFlg",
//         "OtherRemDtaa",
//         "TaxIndDtaaFlg",
//         "RelArtDetlDDtaa",
//       ],
//       TDSDetails: [
//         "AmtPayForgnTds",
//         "AmtPayIndianTds",
//         "RateTdsSecbFlg",
//         "RateTdsSecB",
//         "ActlAmtTdsForgn",
//         "DednDateTds",
//       ],
//       Declaration: [
//         "LandlordName",
//         "StyledName",
//         "I_We",
//         "VerificationDate",
//         "VerDesignation",
//         "VerificationPlace",
//       ],
//     };

//     for (const [section, order] of Object.entries(schemaOrders)) {
//       const regex = new RegExp(`<ns5:${section}>([\\s\\S]*?)<\\/ns5:${section}>`, "g");
//       xml = xml.replace(regex, (match, inner) => reorderBlock(inner, order, section));
//     }

//     xml = xml.replace(/\n{2,}/g, "\n").split("\n").map(l => l.replace(/\s+$/, "")).join("\n");

//     fs.writeFileSync(outputPath, xml, "utf8");
//   } catch (err) {
//     console.error("❌ reorderXml Error:", err.message);
//     fs.writeFileSync(outputPath, "<error>Reorder failed</error>");
//   }
// }

// function reorderBlock(blockText, orderArray, blockName) {
//   const tagPattern = /<ns5:([A-Za-z0-9_]+)>([\s\S]*?)<\/ns5:\1>/g;
//   const tags = [];
//   let match;
//   while ((match = tagPattern.exec(blockText)) !== null)
//     tags.push({ name: match[1], content: match[0] });

//   if (tags.length === 0)
//     return `<ns5:${blockName}>${blockText}</ns5:${blockName}>`;

//   const sorted = [...tags].sort((a, b) => {
//     const ai = orderArray.indexOf(a.name);
//     const bi = orderArray.indexOf(b.name);
//     if (ai === -1 && bi === -1) return 0;
//     if (ai === -1) return 1;
//     if (bi === -1) return -1;
//     return ai - bi;
//   });

//   const indentMatch = blockText.match(/^\s+/);
//   const indent = indentMatch ? indentMatch[0] : "  ";
//   const rebuilt = sorted.map(t => indent + t.content.trim()).join("\n");

//   return `<ns5:${blockName}>\n${rebuilt}\n${indent}</ns5:${blockName}>`;
// }





/* other code  */


import fs from "fs";

/**
 * ✅ Text-safe reorder preserving structure, zeroes, and line spacing.
 */
export async function reorderXml(inputPath, outputPath) {
  try {
    let xml = fs.readFileSync(inputPath, "utf8");
    xml = xml.replace(/\r\n/g, "\n");

    // Schema-based order for sections (editable)
    const schemaOrders = {
      RemittanceDetls: [
        "NameBankCode",
        "BranchName",
        "PropDateRem",
        "NatureRemCategory",
        "BsrCode",
        "CountryRemMadeSecb",
        "CurrencySecbCode",
        "AmtPayForgnRem",
        "AmtPayIndRem",
        "TaxPayGrossSecb",
        "RevPurCategory",
        "RevPurCode",
      ],
    };

    for (const [section, order] of Object.entries(schemaOrders)) {
      const regex = new RegExp(`<ns5:${section}>([\\s\\S]*?)<\\/ns5:${section}>`, "g");
      xml = xml.replace(regex, (match, inner) => reorderBlock(inner, order, section));
    }

    // 🩹 Fix version precision
    xml = xml.replace(/<Form:SWVersionNo>1<\/Form:SWVersionNo>/g, "<Form:SWVersionNo>1.0</Form:SWVersionNo>");

    // 🧹 Clean whitespace
    xml = xml.replace(/\n{2,}/g, "\n");
    xml = xml.split("\n").map(l => l.replace(/\s+$/, "")).join("\n");

    fs.writeFileSync(outputPath, xml, "utf8");
  } catch (err) {
    console.error("❌ reorderXml Error:", err.message);
  }
}

function reorderBlock(blockText, orderArray, blockName) {
  const tagPattern = /<ns5:([A-Za-z0-9_]+)>([\s\S]*?)<\/ns5:\1>/g;
  const tags = [];
  let match;
  while ((match = tagPattern.exec(blockText)) !== null)
    tags.push({ name: match[1], content: match[0] });

  if (tags.length === 0) return `<ns5:${blockName}>${blockText}</ns5:${blockName}>`;

  const sorted = [...tags].sort((a, b) => {
    const ai = orderArray.indexOf(a.name);
    const bi = orderArray.indexOf(b.name);
    return ai - bi;
  });

  const indentMatch = blockText.match(/^\s+/);
  const indent = indentMatch ? indentMatch[0] : "  ";
  const rebuilt = sorted.map(t => indent + t.content.trim()).join("\n");
  return `<ns5:${blockName}>\n${rebuilt}\n${indent}</ns5:${blockName}>`;
}
