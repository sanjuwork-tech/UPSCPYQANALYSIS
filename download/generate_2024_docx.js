import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        Header, Footer, AlignmentType, PageOrientation, BorderStyle, WidthType, 
        ShadingType, VerticalAlign, PageNumber } from 'docx';
import fs from 'fs';

// Import questions from TypeScript file
import { questions2024 } from '../src/data/questions2024.js';
const questions = questions2024;

// Colors from "Ink & Zen" palette
const colors = {
  primary: "#0B1220",
  body: "#0F172A",
  secondary: "#2B2B2B",
  accent: "#9AA6B2",
  tableBg: "#F1F5F9",
  headerBg: "#D5E8F0"
};

// Table border style
const tableBorder = { style: BorderStyle.SINGLE, size: 8, color: colors.accent };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// Column widths for landscape A4 (16838 DXA width - margins)
// 6 columns: Q.No(600), Theme(1800), WhyAsked(1800), Language(2400), Diagnosis(3600), Answer(500)
const colWidths = [600, 1800, 1800, 2400, 3600, 500];

// Count valid questions (exclude dropped)
const validQuestions = questions.filter(q => q.ans !== "X");
const droppedCount = questions.filter(q => q.ans === "X").length;

// Create header row
function createHeaderRow() {
  const headers = ["Q.No", "Theme", "Why Asked", "Language Trap", "Logical Diagnosis", "Ans"];
  return new TableRow({
    tableHeader: true,
    children: headers.map((header, i) => new TableCell({
      borders: cellBorders,
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 60, after: 60 },
        children: [new TextRun({ text: header, bold: true, size: 20, font: "Times New Roman", color: colors.primary })]
      })]
    }))
  });
}

// Create data row
function createDataRow(q) {
  const cells = [
    q.q.toString(),
    q.theme,
    q.whyAsked,
    q.language,
    q.diagnosis,
    q.ans
  ];
  
  return new TableRow({
    children: cells.map((text, i) => new TableCell({
      borders: cellBorders,
      width: { size: colWidths[i], type: WidthType.DXA },
      verticalAlign: VerticalAlign.TOP,
      children: [new Paragraph({
        alignment: i === 0 || i === 5 ? AlignmentType.CENTER : AlignmentType.LEFT,
        spacing: { before: 40, after: 40 },
        children: [new TextRun({ 
          text: text, 
          size: 16, 
          font: "Times New Roman",
          color: q.ans === "X" ? "#DC2626" : colors.body, // Red for dropped questions
          bold: i === 0 || i === 5
        })]
      })]
    }))
  });
}

// Create document
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Times New Roman", size: 20 }
      }
    },
    paragraphStyles: [
      {
        id: "Title",
        name: "Title",
        basedOn: "Normal",
        run: { size: 36, bold: true, color: colors.primary, font: "Times New Roman" },
        paragraph: { spacing: { before: 120, after: 120 }, alignment: AlignmentType.CENTER }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        margin: { top: 720, right: 720, bottom: 720, left: 720 },
        size: { orientation: PageOrientation.LANDSCAPE }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ 
            text: "UPSC Prelims 2024 PYQ Analysis - 100 Questions (3 Dropped)", 
            bold: true, 
            size: 22, 
            font: "Times New Roman",
            color: colors.primary
          })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Page ", size: 18, font: "Times New Roman" }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18 }),
            new TextRun({ text: " of ", size: 18, font: "Times New Roman" }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18 })
          ]
        })]
      })
    },
    children: [
      // Title
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 240 },
        children: [new TextRun({ 
          text: "UPSC Civil Services Preliminary Examination 2024 - PYQ Analysis", 
          bold: true, 
          size: 32, 
          font: "Times New Roman",
          color: colors.primary
        })]
      }),
      // Subtitle
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ 
          text: `Total Questions: 100 | Valid: ${validQuestions.length} | Dropped: ${droppedCount} (Q.20, Q.52, Q.57)`, 
          size: 20, 
          font: "Times New Roman",
          color: colors.secondary
        })]
      }),
      // Table
      new Table({
        columnWidths: colWidths,
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        rows: [
          createHeaderRow(),
          ...questions.map(q => createDataRow(q))
        ]
      }),
      // Caption
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 160 },
        children: [new TextRun({ 
          text: "Table: UPSC 2024 Prelims Question Analysis with Logical Diagnosis and Language Trap Decoding", 
          size: 16, 
          italics: true,
          font: "Times New Roman",
          color: colors.accent
        })]
      })
    ]
  }]
});

// Generate and save
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/z/my-project/public/analysis/UPSC_2024_PYQ_Analysis.docx", buffer);
  console.log("Generated: /home/z/my-project/public/analysis/UPSC_2024_PYQ_Analysis.docx");
});
