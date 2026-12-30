// Generates a clean, valid single-page PDF resume using only supplied facts
// and clear placeholder markers for missing contact details/dates.
import fs from 'node:fs';
import path from 'node:path';

function escapePdfText(str) {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

const lines = [];
let y = 755;

function addText(text, x, font, size, r = 0.08, g = 0.08, b = 0.14) {
  lines.push(
    `BT /${font} ${size} Tf ${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} rg ${x} ${y} Td (${escapePdfText(text)}) Tj ET`
  );
}

function addLine(x1, y1, x2, y2, w = 0.75, r = 0.55, g = 0.36, b = 0.96) {
  lines.push(
    `${w} w ${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} RG ${x1} ${y1} m ${x2} ${y2} l S`
  );
}

function section(title) {
  y -= 18;
  addText(title.toUpperCase(), 48, 'F2', 10.5, 0.36, 0.19, 0.74);
  y -= 5;
  addLine(48, y, 564, y, 0.6, 0.78, 0.73, 0.94);
  y -= 14;
}

// Header
addText('VEDA BHAVISHYA GUDIVAKA', 48, 'F2', 20, 0.07, 0.07, 0.12);
y -= 18;
addText('Technology Enthusiast | Developer | Problem Solver', 48, 'F1', 10.5, 0.36, 0.19, 0.74);
y -= 14;
addText('Email: [Add Email]  |  LinkedIn: [Add LinkedIn URL]  |  GitHub: [Add GitHub URL]', 48, 'F1', 8.5, 0.35, 0.35, 0.42);
y -= 10;
addLine(48, y, 564, y, 1.0, 0.55, 0.36, 0.96);

// Education
section('Education');
addText('B.Tech - Artificial Intelligence and Machine Learning', 48, 'F2', 10);
addText('CGPA: 9.56', 495, 'F2', 10, 0.36, 0.19, 0.74);
y -= 12;
addText('Shri Vishnu Engineering College for Women (Currently Pursuing)', 48, 'F1', 9, 0.3, 0.3, 0.38);
y -= 14;
addText('Intermediate - Bhashyam Junior College', 48, 'F2', 9.5);
addText('98.7%', 520, 'F2', 9.5, 0.36, 0.19, 0.74);
y -= 13;
addText('Secondary Education - Class 10', 48, 'F2', 9.5);
addText('Marks: 598', 498, 'F2', 9.5, 0.36, 0.19, 0.74);

// Technical Skills
section('Technical Skills');
const skillRows = [
  ['Languages:', 'Java, Python, JavaScript'],
  ['Frontend:', 'HTML, CSS, JavaScript, React.js, Next.js'],
  ['Backend & DB:', 'Node.js, Flask, REST APIs, SQL, SQLite'],
  ['AI & ML:', 'Machine Learning, Deep Learning, OpenCV, MediaPipe, NumPy, SciPy, Scikit-learn, YOLOv8'],
  ['Data Analytics:', 'SQL, Advanced Excel, Power BI, Data Visualization, Data Analysis'],
  ['Core CS & Tools:', 'DSA, OOP, DBMS, OS, Problem Solving, Git, GitHub, VS Code'],
];
for (const [label, vals] of skillRows) {
  addText(label, 48, 'F2', 9);
  addText(vals, 130, 'F1', 9, 0.2, 0.2, 0.27);
  y -= 13;
}

// Experience
section('Experience & Internships');
const exps = [
  ['Full Stack Development Intern - Ananya Hi Solutions', '[Add dates]', 'Gained practical experience in full-stack web development and application development.'],
  ['AI/ML Intern - Infosys Springboard', '[Add dates]', 'Worked with machine learning concepts and ML pipelines; exposure to practical AI/ML workflows.'],
  ['Full Stack Developer Intern - Startup', '[Add dates]', 'Reusable e-commerce solutions, client UIs, admin panels, dummy PhonePe payment testing.'],
  ['Java Intern - AptPath', '[Add dates]', 'Worked on Java development and the RouteMax project.'],
];
for (const [role, dt, desc] of exps) {
  addText(role, 48, 'F2', 9.5);
  addText(dt, 505, 'F1', 8.5, 0.45, 0.45, 0.52);
  y -= 12;
  addText('- ' + desc, 56, 'F1', 8.75, 0.24, 0.24, 0.32);
  y -= 15;
}

// Projects
section('Featured Projects');
const projs = [
  ['CardioVision - Contactless Cardiovascular Monitoring Using RGB Video', 'Python, OpenCV, MediaPipe, NumPy, SciPy, Scikit-learn', 'Explores heart rate and blood pressure estimation using facial video and rPPG.'],
  ['Multi-Tenant E-Commerce Platform', 'React, Next.js, Node.js, Drizzle ORM, SQLite', 'Configurable independent client storefronts with separate databases and admin panels.'],
  ['EyeSpy', 'Python, YOLOv8, MediaPipe, OpenCV', 'Computer vision eye monitoring application detecting and analyzing eye regions.'],
  ['PrognosAI', 'Python, BiLSTM, Machine Learning, Streamlit', 'Estimates Remaining Useful Life of engines using NASA CMAPSS data and BiLSTM.'],
];
for (const [name, tech, desc] of projs) {
  addText(name, 48, 'F2', 9.5);
  y -= 11;
  addText('Tech: ' + tech, 56, 'F1', 8.5, 0.36, 0.19, 0.74);
  y -= 11;
  addText('- ' + desc, 56, 'F1', 8.75, 0.24, 0.24, 0.32);
  y -= 15;
}

// Certifications
section('Certifications');
const certs = [
  'NPTEL - Software Engineering  [Add date]',
  'Infosys Springboard Internship  [Add date]',
  'Infosys Springboard AI/ML Internship  [Add date]',
  'Skill Nation - Advanced Excel  [Add date]',
  'Skill Nation - Power BI  [Add date]',
];
for (const cert of certs) {
  addText('- ' + cert, 48, 'F1', 9, 0.2, 0.2, 0.28);
  y -= 12;
}

// Footer note
y = 36;
addText('Placeholder resume generated from supplied portfolio details. Replace public/Veda_Bhavishya_Gudivaka_Resume.pdf with your final resume PDF.', 48, 'F1', 7.5, 0.5, 0.5, 0.56);

const stream = lines.join('\n');

const objects = [
  '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
  '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
  '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj',
  '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
  '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
  `6 0 obj << /Length ${Buffer.byteLength(stream, 'utf8')} >> stream\n${stream}\nendstream endobj`,
];

let pdf = '%PDF-1.4\n';
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, 'utf8'));
  pdf += obj + '\n';
}
const xrefPos = Buffer.byteLength(pdf, 'utf8');
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
for (let i = 1; i <= objects.length; i++) {
  pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
}
pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

const outPath = path.resolve('public', 'Veda_Bhavishya_Gudivaka_Resume.pdf');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, pdf, 'utf8');
console.log('Generated resume PDF at:', outPath);
