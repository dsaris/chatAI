import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import multer from "multer";
import fs from "fs";

import pdf from "pdf-parse-debugging-disabled";
import mammoth from "mammoth";
import xlsx from "xlsx";

import { GoogleGenAI }
from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.static("public"));

const upload =
  multer({
    dest: "uploads/"
  });

const ai =
  new GoogleGenAI({
    apiKey:
      process.env.GEMINI_API_KEY,
  });

/* CHAT */

app.post(
  "/chat",
  upload.single("document"),

  async (req, res) => {

    try {

      const message =
        req.body.message;

      let documentText = "";

      /* FILE PROCESSING */

      if (req.file) {

        const filePath =
          req.file.path;

        const ext =
          req.file.originalname
          .split(".")
          .pop()
          .toLowerCase();

        /* PDF */

        if (ext === "pdf") {

          const data =
            await pdf(
              fs.readFileSync(
                filePath
              )
            );

          documentText =
            data.text;
        }

        /* DOCX */

        else if (
          ext === "docx"
        ) {

          const result =
            await mammoth
            .extractRawText({
              path: filePath
            });

          documentText =
            result.value;
        }

        /* XLSX */

        else if (
          ext === "xlsx"
        ) {

          const workbook =
            xlsx.readFile(
              filePath
            );

          const sheet =
            workbook.Sheets[
              workbook
              .SheetNames[0]
            ];

          documentText =
            JSON.stringify(
              xlsx.utils
              .sheet_to_json(sheet)
            );
        }

        /* CSV */

        else if (
          ext === "csv"
        ) {

          documentText =
            fs.readFileSync(
              filePath,
              "utf8"
            );
        }

        /* DELETE FILE */

        fs.unlinkSync(filePath);
      }

      /* PROMPT */

      const prompt = `
Anda adalah Office AI Assistant.

Bantu user memahami dokumen kantor.

Dokumen:
${documentText}

Pertanyaan User:
${message}
`;

      const response =
        await ai.models
        .generateContent({

          model:
            "gemini-2.5-flash",

          contents: prompt,
        });

      const text =
        response.text ||
        "Tidak ada response";

      res.json({
        reply: text,
      });

    } catch (err) {

      console.error(err);

      res.status(500).json({
        error:
          "Server Error",
      });
    }
  }
);

const PORT =
  process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(
    `Server running:
http://localhost:${PORT}`
  );
});