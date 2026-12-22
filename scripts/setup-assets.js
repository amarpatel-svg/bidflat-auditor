'use strict';
const fs = require('node:fs');
const path = require('node:path');
const fflate = require('fflate');

const root = path.resolve(__dirname, '..');
const umd = path.join(root, 'node_modules', 'fflate', 'umd', 'index.js');
if (fs.existsSync(umd)) {
  fs.copyFileSync(umd, path.join(root, 'fflate.js'));
}

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const sheetXml = (rows) => {
  const body = rows
    .map(([r, q, a, e, isFormula]) => {
      const cells = [
        `<c r="A${r}" t="inlineStr"><is><t>${esc(q)}</t></is></c>`,
        isFormula
          ? `<c r="B${r}"><f>${esc(a)}</f></c>`
          : a
            ? `<c r="B${r}" t="inlineStr"><is><t>${esc(a)}</t></is></c>`
            : '',
        e ? `<c r="C${r}" t="inlineStr"><is><t>${esc(e)}</t></is></c>` : '',
      ].join('');
      return `<row r="${r}">${cells}</row>`;
    })
    .join('');
  return (
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
    '<row r="1"><c r="A1" t="inlineStr"><is><t>Question</t></is></c>' +
    '<c r="B1" t="inlineStr"><is><t>Answer</t></is></c>' +
    '<c r="C1" t="inlineStr"><is><t>Evidence</t></is></c></row>' +
    body +
    '</sheetData></worksheet>'
  );
};

const tabs = [
  [
    'Security',
    [
      [2, 'Is customer data encrypted at rest?', 'Yes', 'Security policy §4'],
      [3, 'Who approves privileged access?', '', ''],
      [4, 'Do you maintain a SOC 2 report?', 'Yes', ''],
    ],
  ],
  [
    'Operations',
    [
      [6, 'How often are backups tested?', 'Quarterly', 'Recovery plan'],
      [7, 'Who approves privileged access', 'IT lead', 'Access policy'],
      [8, 'What is the recovery time objective?', 'IF(A8="","TBD","4h")', '', true],
    ],
  ],
  [
    'Procurement',
    [
      [2, 'What payment terms do you offer?', 'Net 30', 'Order form'],
      [3, 'Is customer data encrypted at rest?', '', ''],
      [4, 'Describe your onboarding process.', 'Two workshops', ''],
    ],
  ],
];

const files = {
  '[Content_Types].xml':
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    tabs
      .map(
        (_, i) =>
          `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
      )
      .join('') +
    '</Types>',
  '_rels/.rels':
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
    '</Relationships>',
  'xl/workbook.xml':
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
    tabs
      .map(([name], i) => `<sheet name="${esc(name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`)
      .join('') +
    '</sheets></workbook>',
  'xl/_rels/workbook.xml.rels':
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    tabs
      .map(
        (_, i) =>
          `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`
      )
      .join('') +
    '</Relationships>',
};

tabs.forEach(([, rows], i) => {
  files[`xl/worksheets/sheet${i + 1}.xml`] = sheetXml(rows);
});

const zipped = fflate.zipSync(
  Object.fromEntries(Object.entries(files).map(([k, v]) => [k, fflate.strToU8(v)]))
);
fs.writeFileSync(path.join(root, 'sample.xlsx'), Buffer.from(zipped));
