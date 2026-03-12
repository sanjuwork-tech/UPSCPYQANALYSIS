import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  Header,
  Footer,
  AlignmentType,
  PageOrientation,
  BorderStyle,
  WidthType,
  ShadingType,
  VerticalAlign,
  PageNumber,
  HeadingLevel
} from 'docx';
import * as fs from 'fs';

// Import question data
const questions2017 = require('../src/data/questions2017').questions2017;
const questions2022 = require('../src/data/questions2022').questions2022;

// Subject colors and names
const subjectColors: Record<string, string> = {
  polity: '3B82F6',
  economy: '10B981',
  geography: 'F59E0B',
  history: 'EF4444',
  environment: '22C55E',
  science: '8B5CF6',
  currentAffairs: 'EC4899',
  international: '6366F1'
};

const subjectNames: Record<string, string> = {
  polity: 'Polity & Governance',
  economy: 'Economy',
  geography: 'Geography',
  history: 'History & Culture',
  environment: 'Environment & Ecology',
  science: 'Science & Technology',
  currentAffairs: 'Current Affairs',
  international: 'International Relations'
};

// Table border style
const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };
const headerBorders = { top: tableBorder, bottom: { style: BorderStyle.SINGLE, size: 2, color: '3B82F6' }, left: tableBorder, right: tableBorder };

// Statistics from analysisData
const stats2017 = { polity: 21, economy: 14, geography: 7, history: 16, environment: 15, science: 12, currentAffairs: 1, international: 14 };
const stats2022 = { polity: 10, economy: 16, geography: 18, history: 16, environment: 14, science: 13, currentAffairs: 1, international: 8 };

function createDocument(year: number, questions: any[], stats: Record<string, number>) {
  // Create table rows for questions
  const questionRows = questions.map((q: any, index: number) => {
    const bgColor = q.ans === 'X' ? 'FEF2F2' : (index % 2 === 0 ? 'FFFFFF' : 'F8FAFC');
    return new TableRow({
      children: [
        new TableCell({
          borders: cellBorders,
          width: { size: 600, type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.TOP,
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: q.ans === 'X' ? `${q.q}*` : String(q.q), bold: true, size: 18, color: q.ans === 'X' ? 'DC2626' : '1F2937' })]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 1500, type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.TOP,
          children: [new Paragraph({
            children: [
              new TextRun({ text: '● ', color: subjectColors[q.subject] || '6B7280', size: 18 }),
              new TextRun({ text: q.theme, size: 18, bold: true, color: '1F2937' })
            ]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 2000, type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.TOP,
          children: [new Paragraph({ children: [new TextRun({ text: q.whyAsked, size: 18, color: '4B5563' })] })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 2000, type: WidthType.DXA },
          shading: { fill: 'FEF3C7', type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.TOP,
          children: [new Paragraph({ children: [new TextRun({ text: q.language, size: 18, color: '92400E' })] })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 2500, type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.TOP,
          children: [new Paragraph({ children: [new TextRun({ text: q.diagnosis, size: 18, color: '4B5563' })] })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 600, type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({
              text: q.ans,
              bold: true,
              size: 20,
              color: q.ans === 'X' ? 'DC2626' : (q.ans.length > 1 ? '1D4ED8' : '059669')
            })]
          })]
        })
      ]
    });
  });

  // Create statistics table
  const statsRows = Object.entries(stats).map(([subject, count]) => 
    new TableRow({
      children: [
        new TableCell({
          borders: cellBorders,
          width: { size: 2500, type: WidthType.DXA },
          shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
          children: [new Paragraph({
            children: [
              new TextRun({ text: '● ', color: subjectColors[subject], size: 20 }),
              new TextRun({ text: subjectNames[subject], size: 20, color: '1F2937' })
            ]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: 1000, type: WidthType.DXA },
          shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: String(count), bold: true, size: 22, color: '1F2937' })]
          })]
        })
      ]
    })
  );

  const doc = new Document({
    styles: {
      default: { document: { run: { font: 'Times New Roman', size: 22 } } },
      paragraphStyles: [
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
          run: { size: 36, bold: true, color: '1F2937', font: 'Times New Roman' },
          paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
          run: { size: 28, bold: true, color: '1F2937', font: 'Times New Roman' },
          paragraph: { spacing: { before: 200, after: 100 } } }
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
            children: [new TextRun({ text: `UPSC Prelims ${year} PYQ Analysis`, italics: true, size: 18, color: '6B7280' })]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: 'Page ', size: 18, color: '6B7280' }),
              new TextRun({ children: [PageNumber.CURRENT], size: 18, color: '6B7280' }),
              new TextRun({ text: ' of ', size: 18, color: '6B7280' }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: '6B7280' })
            ]
          })]
        })
      },
      children: [
        // Title
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          children: [new TextRun({ text: `UPSC Prelims ${year} PYQ Pattern Analysis`, bold: true, size: 40 })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
          children: [new TextRun({ text: `${questions.length} Questions | Comprehensive Subject-wise Analysis`, size: 22, color: '6B7280' })]
        }),
        
        // Subject Distribution Section
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: 'Subject Distribution' })]
        }),
        new Table({
          columnWidths: [2500, 1000],
          margins: { top: 50, bottom: 50, left: 100, right: 100 },
          rows: statsRows
        }),
        new Paragraph({ spacing: { after: 200 }, children: [] }),
        
        // Analysis Methodology
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: 'Analysis Methodology' })]
        }),
        new Paragraph({
          spacing: { after: 100 },
          children: [new TextRun({ text: 'Theme: ', bold: true, size: 20 }), new TextRun({ text: 'Identifies the core subject/topic being tested in each question.', size: 20, color: '4B5563' })]
        }),
        new Paragraph({
          spacing: { after: 100 },
          children: [new TextRun({ text: 'Why Asked: ', bold: true, size: 20 }), new TextRun({ text: 'Explains UPSC\'s intent behind asking this question.', size: 20, color: '4B5563' })]
        }),
        new Paragraph({
          spacing: { after: 100 },
          children: [new TextRun({ text: 'Language Trap: ', bold: true, size: 20 }), new TextRun({ text: 'Highlights tricky wording, absolute terms, or common misconceptions.', size: 20, color: '4B5563' })]
        }),
        new Paragraph({
          spacing: { after: 200 },
          children: [new TextRun({ text: 'Logical Diagnosis: ', bold: true, size: 20 }), new TextRun({ text: 'Provides reasoning-based approach to arrive at the correct answer.', size: 20, color: '4B5563' })]
        }),
        
        // Questions Table Header
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: 'Question-wise Analysis' })]
        }),
        
        // Questions Table
        new Table({
          columnWidths: [600, 1500, 2000, 2000, 2500, 600],
          margins: { top: 50, bottom: 50, left: 80, right: 80 },
          rows: [
            // Header row
            new TableRow({
              tableHeader: true,
              children: [
                new TableCell({
                  borders: headerBorders,
                  width: { size: 600, type: WidthType.DXA },
                  shading: { fill: 'EFF6FF', type: ShadingType.CLEAR },
                  verticalAlign: VerticalAlign.CENTER,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Q.No', bold: true, size: 18, color: '1E40AF' })] })]
                }),
                new TableCell({
                  borders: headerBorders,
                  width: { size: 1500, type: WidthType.DXA },
                  shading: { fill: 'EFF6FF', type: ShadingType.CLEAR },
                  verticalAlign: VerticalAlign.CENTER,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Theme', bold: true, size: 18, color: '1E40AF' })] })]
                }),
                new TableCell({
                  borders: headerBorders,
                  width: { size: 2000, type: WidthType.DXA },
                  shading: { fill: 'EFF6FF', type: ShadingType.CLEAR },
                  verticalAlign: VerticalAlign.CENTER,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Why Asked', bold: true, size: 18, color: '1E40AF' })] })]
                }),
                new TableCell({
                  borders: headerBorders,
                  width: { size: 2000, type: WidthType.DXA },
                  shading: { fill: 'EFF6FF', type: ShadingType.CLEAR },
                  verticalAlign: VerticalAlign.CENTER,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Language Trap', bold: true, size: 18, color: '1E40AF' })] })]
                }),
                new TableCell({
                  borders: headerBorders,
                  width: { size: 2500, type: WidthType.DXA },
                  shading: { fill: 'EFF6FF', type: ShadingType.CLEAR },
                  verticalAlign: VerticalAlign.CENTER,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Logical Diagnosis', bold: true, size: 18, color: '1E40AF' })] })]
                }),
                new TableCell({
                  borders: headerBorders,
                  width: { size: 600, type: WidthType.DXA },
                  shading: { fill: 'EFF6FF', type: ShadingType.CLEAR },
                  verticalAlign: VerticalAlign.CENTER,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Ans', bold: true, size: 18, color: '1E40AF' })] })]
                })
              ]
            }),
            ...questionRows
          ]
        })
      ]
    }]
  });

  return doc;
}

async function main() {
  // Generate 2017 document
  const doc2017 = createDocument(2017, questions2017, stats2017);
  const buffer2017 = await Packer.toBuffer(doc2017);
  fs.writeFileSync('/home/z/my-project/public/analysis/UPSC_2017_PYQ_Analysis.docx', buffer2017);
  console.log('Created UPSC_2017_PYQ_Analysis.docx');

  // Generate 2022 document
  const doc2022 = createDocument(2022, questions2022, stats2022);
  const buffer2022 = await Packer.toBuffer(doc2022);
  fs.writeFileSync('/home/z/my-project/public/analysis/UPSC_2022_PYQ_Analysis.docx', buffer2022);
  console.log('Created UPSC_2022_PYQ_Analysis.docx');
}

main().catch(console.error);
