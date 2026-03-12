const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, 
        AlignmentType, PageOrientation, BorderStyle, WidthType, HeadingLevel, ShadingType, 
        VerticalAlign, PageNumber } = require('docx');
const fs = require('fs');
const path = require('path');

// Import question data
const questions2014 = require('../src/data/questions2014').questions2014;
const questions2015 = require('../src/data/questions2015').questions2015;
const questions2016 = require('../src/data/questions2016').questions2016;

// Subject display names
const subjectNames: Record<string, string> = {
  polity: 'Polity',
  economy: 'Economy',
  geography: 'Geography',
  history: 'History',
  environment: 'Environment',
  science: 'Science',
  currentAffairs: 'Current',
  international: 'Intl'
};

// Table border style
const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// Create document for a year
function createDocument(year: number, questions: any[]) {
  // Column widths for landscape orientation (total width ~15840 DXA for letter landscape)
  const colWidths = [600, 2400, 2400, 3200, 4200, 500, 600];
  
  // Create header row
  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      createHeaderCell('Q.No', colWidths[0]),
      createHeaderCell('Theme', colWidths[1]),
      createHeaderCell('Why Asked', colWidths[2]),
      createHeaderCell('Language Trap', colWidths[3]),
      createHeaderCell('Logical Diagnosis', colWidths[4]),
      createHeaderCell('Ans', colWidths[5]),
      createHeaderCell('Subject', colWidths[6])
    ]
  });

  // Create data rows
  const dataRows = questions.map(q => new TableRow({
    children: [
      createDataCell(q.q.toString(), colWidths[0], AlignmentType.CENTER),
      createDataCell(q.theme, colWidths[1]),
      createDataCell(q.whyAsked, colWidths[2]),
      createDataCell(q.language, colWidths[3]),
      createDataCell(q.diagnosis, colWidths[4]),
      createDataCell(q.ans, colWidths[5], AlignmentType.CENTER, true),
      createDataCell(subjectNames[q.subject] || q.subject, colWidths[6], AlignmentType.CENTER)
    ]
  }));

  // Create document
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: 'Calibri', size: 18 } // 9pt
        }
      },
      paragraphStyles: [
        {
          id: 'Title',
          name: 'Title',
          basedOn: 'Normal',
          run: { size: 48, bold: true, font: 'Times New Roman' },
          paragraph: { spacing: { before: 120, after: 120 }, alignment: AlignmentType.CENTER }
        },
        {
          id: 'Heading1',
          name: 'Heading 1',
          basedOn: 'Normal',
          run: { size: 28, bold: true, font: 'Times New Roman' },
          paragraph: { spacing: { before: 200, after: 100 } }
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
            children: [new TextRun({ text: `UPSC Prelims ${year} PYQ Analysis`, bold: true, size: 24, font: 'Times New Roman' })]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: 'Page ', size: 18 }),
              new TextRun({ children: [PageNumber.CURRENT], size: 18 }),
              new TextRun({ text: ' of ', size: 18 }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18 })
            ]
          })]
        })
      },
      children: [
        new Paragraph({
          heading: HeadingLevel.TITLE,
          children: [new TextRun({ text: `UPSC Prelims ${year} PYQ Pattern Analysis`, bold: true })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: `${questions.length} Questions - English Questions Only`, size: 22, color: '666666' })]
        }),
        new Paragraph({
          spacing: { before: 100, after: 100 },
          children: [new TextRun({ text: 'Analysis Methodology:', bold: true, size: 22 })]
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [new TextRun({ text: '- Theme: Identifies the core subject/topic being tested in each question.', size: 18 })]
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [new TextRun({ text: '- Why Asked: Explains UPSC\'s intent behind asking this question.', size: 18 })]
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [new TextRun({ text: '- Language Trap: Highlights tricky wording, absolute terms, or common misconceptions.', size: 18 })]
        }),
        new Paragraph({
          spacing: { after: 200 },
          children: [new TextRun({ text: '- Logical Diagnosis: Provides reasoning-based approach to arrive at the correct answer.', size: 18 })]
        }),
        new Table({
          columnWidths: colWidths,
          rows: [headerRow, ...dataRows]
        })
      ]
    }]
  });

  return doc;
}

function createHeaderCell(text: string, width: number): any {
  return new TableCell({
    borders: cellBorders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: 'E8F4F8', type: ShadingType.CLEAR },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text, bold: true, size: 18, font: 'Calibri' })]
    })]
  });
}

function createDataCell(text: string, width: number, alignment = AlignmentType.LEFT, isAnswer = false): any {
  return new TableCell({
    borders: cellBorders,
    width: { size: width, type: WidthType.DXA },
    verticalAlign: VerticalAlign.TOP,
    children: [new Paragraph({
      alignment,
      spacing: { before: 40, after: 40 },
      children: [new TextRun({ 
        text, 
        size: 16, 
        font: 'Calibri',
        bold: isAnswer,
        color: isAnswer ? '2E7D32' : '333333'
      })]
    })]
  });
}

async function generateDocuments() {
  const outputDir = path.join(__dirname, '../public/analysis');
  
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Generate 2014 document
  const doc2014 = createDocument(2014, questions2014);
  const buffer2014 = await Packer.toBuffer(doc2014);
  fs.writeFileSync(path.join(outputDir, 'UPSC_2014_PYQ_Analysis.docx'), buffer2014);
  console.log('Generated: UPSC_2014_PYQ_Analysis.docx');

  // Generate 2015 document
  const doc2015 = createDocument(2015, questions2015);
  const buffer2015 = await Packer.toBuffer(doc2015);
  fs.writeFileSync(path.join(outputDir, 'UPSC_2015_PYQ_Analysis.docx'), buffer2015);
  console.log('Generated: UPSC_2015_PYQ_Analysis.docx');

  // Generate 2016 document
  const doc2016 = createDocument(2016, questions2016);
  const buffer2016 = await Packer.toBuffer(doc2016);
  fs.writeFileSync(path.join(outputDir, 'UPSC_2016_PYQ_Analysis.docx'), buffer2016);
  console.log('Generated: UPSC_2016_PYQ_Analysis.docx');

  console.log('All documents generated successfully!');
}

generateDocuments().catch(console.error);
