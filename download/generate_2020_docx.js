import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, 
        AlignmentType, PageOrientation, BorderStyle, WidthType, ShadingType, VerticalAlign, PageNumber } from 'docx';
import fs from 'fs';

// Import questions from TypeScript file (need to parse)
import * as questionsData from '../src/data/questions2020.js';

// Color scheme - Academic style
const colors = {
  primary: '#1E3A5F',
  secondary: '#2B5F8A',
  accent: '#4A90D9',
  headerBg: '#F1F5F9',
  textPrimary: '#0F172A',
  textSecondary: '#475569'
};

// Table border style
const tableBorder = { style: BorderStyle.SINGLE, size: 8, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// Column widths for landscape A4 (16838 DXA width - margins)
// 6 columns: Q.No (600), Theme (2200), Why Asked (2400), Language Trap (2400), Diagnosis (4000), Ans (600)
const colWidths = [600, 2200, 2400, 2400, 4000, 600];

// Create header row
function createHeaderRow() {
  const headers = ['Q.No', 'Theme', 'Why Asked', 'Language Trap', 'Logical Diagnosis', 'Ans'];
  return new TableRow({
    tableHeader: true,
    children: headers.map((header, i) => new TableCell({
      borders: cellBorders,
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: colors.headerBg.slice(1), type: ShadingType.CLEAR },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: header, bold: true, size: 20, font: "Times New Roman", color: colors.primary.slice(1) })]
      })]
    }))
  });
}

// Create question row
function createQuestionRow(q, index) {
  const isEven = index % 2 === 0;
  const bgColor = isEven ? 'FFFFFF' : 'F8FAFC';
  
  const cells = [
    { text: String(q.q), align: AlignmentType.CENTER, width: colWidths[0] },
    { text: q.theme, align: AlignmentType.LEFT, width: colWidths[1] },
    { text: q.whyAsked, align: AlignmentType.LEFT, width: colWidths[2] },
    { text: q.language, align: AlignmentType.LEFT, width: colWidths[3] },
    { text: q.diagnosis, align: AlignmentType.LEFT, width: colWidths[4] },
    { text: q.ans, align: AlignmentType.CENTER, width: colWidths[5] }
  ];
  
  return new TableRow({
    children: cells.map(cell => new TableCell({
      borders: cellBorders,
      width: { size: cell.width, type: WidthType.DXA },
      shading: { fill: bgColor, type: ShadingType.CLEAR },
      verticalAlign: VerticalAlign.TOP,
      children: [new Paragraph({
        alignment: cell.align,
        spacing: { before: 60, after: 60 },
        children: [new TextRun({ 
          text: cell.text, 
          size: 18, 
          font: "Calibri",
          color: cell.text === q.ans ? '16A34A' : colors.textPrimary.slice(1)
        })]
      })]
    }))
  });
}

// Get questions array
const questions = questionsData.questions2020 || [];

// Create document
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Times New Roman", size: 22 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal",
        run: { size: 48, bold: true, color: colors.primary.slice(1), font: "Times New Roman" },
        paragraph: { spacing: { before: 0, after: 200 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, color: colors.primary.slice(1), font: "Times New Roman" },
        paragraph: { spacing: { before: 240, after: 120 } } }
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
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "UPSC Prelims 2020 PYQ Pattern Analysis", italics: true, size: 18, color: colors.textSecondary.slice(1), font: "Calibri" })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Page ", size: 18, font: "Calibri" }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Calibri" }),
            new TextRun({ text: " of ", size: 18, font: "Calibri" }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, font: "Calibri" })
          ]
        })]
      })
    },
    children: [
      // Title
      new Paragraph({
        heading: "Title",
        children: [new TextRun({ text: "UPSC Prelims 2020 PYQ Pattern Analysis", bold: true, size: 48, font: "Times New Roman", color: colors.primary.slice(1) })]
      }),
      // Subtitle
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 300 },
        children: [new TextRun({ 
          text: "98 Valid Questions (Q.27 & Q.52 Dropped) | English Questions Only", 
          size: 22, 
          font: "Calibri",
          color: colors.textSecondary.slice(1)
        })]
      }),
      // Table
      new Table({
        columnWidths: colWidths,
        margins: { top: 80, bottom: 80, left: 100, right: 100 },
        rows: [
          createHeaderRow(),
          ...questions.map((q, i) => createQuestionRow(q, i))
        ]
      }),
      // Footer note
      new Paragraph({
        spacing: { before: 300 },
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ 
          text: "Total: 98 Questions | Polity: 22 | Economy: 20 | History: 18 | Geography: 11 | Environment: 13 | Science: 12 | Current Affairs: 2",
          size: 18,
          font: "Calibri",
          italics: true,
          color: colors.textSecondary.slice(1)
        })]
      })
    ]
  }]
});

// Generate and save
const outputPath = '/home/z/my-project/public/analysis/UPSC_2020_PYQ_Analysis.docx';
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(outputPath, buffer);
  console.log(`Document saved to: ${outputPath}`);
  console.log(`Total questions: ${questions.length}`);
});
