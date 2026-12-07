import {
  educationData,
  leadershipData,
  personalInfo,
  projectsData,
  skillsData,
} from '../data/portfolioData';

/**
 * Normalizes text to safe ASCII for standard PDF Type1 Helvetica encoding
 * and escapes PDF string delimiters.
 */
function toPdfSafeText(value) {
  return String(value || '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

/**
 * Wraps a long string into lines that fit within maxChars.
 */
function wrapText(text, maxChars = 84) {
  const words = toPdfSafeText(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

/**
 * Generates a valid, downloadable single-page PDF resume directly from portfolioData
 * using exact UTF-8 byte offsets for the PDF xref table.
 */
export function downloadResumePdf() {
  const ops = [];
  let y = 748;

  const drawText = (text, { font = 'F1', size = 10, x = 50, leading = 14 } = {}) => {
    if (y < 52) return;
    ops.push(`BT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${toPdfSafeText(text)}) Tj ET`);
    y -= leading;
  };

  const drawRule = () => {
    if (y < 58) return;
    ops.push(`0.75 w 0.78 0.82 0.88 RG 50 ${y + 6} m 562 ${y + 6} l S`);
    y -= 10;
  };

  const drawSectionHeader = (title) => {
    y -= 6;
    drawText(title.toUpperCase(), { font: 'F2', size: 11, leading: 12 });
    drawRule();
  };

  // Header
  drawText(personalInfo.name, { font: 'F2', size: 18, leading: 20 });
  drawText(`${personalInfo.title} | ${personalInfo.location}`, {
    font: 'F1',
    size: 10,
    leading: 14,
  });
  drawText(
    `Email: ${personalInfo.social.email} | GitHub: ${personalInfo.social.github} | LinkedIn: ${personalInfo.social.linkedin}`,
    { font: 'F1', size: 9, leading: 16 }
  );

  // Summary
  drawSectionHeader('Profile Summary');
  for (const line of wrapText(personalInfo.introduction, 88)) {
    drawText(line, { font: 'F1', size: 10, leading: 13 });
  }

  // Education
  drawSectionHeader('Education');
  for (const edu of educationData.items) {
    drawText(edu.degree, { font: 'F2', size: 10, leading: 13 });
    drawText(`${edu.institution} (${edu.duration})`, { font: 'F1', size: 9.5, leading: 13 });
    drawText(`Score: ${edu.grade}`, { font: 'F1', size: 9.5, leading: 13 });
    for (const line of wrapText(`Coursework: ${edu.coursework.join(', ')}`, 88)) {
      drawText(line, { font: 'F1', size: 9.5, leading: 13 });
    }
  }

  // Technical Skills
  drawSectionHeader('Technical Skills');
  for (const cat of skillsData.categories) {
    const list = cat.skills.map((s) => s.name).join(', ');
    drawText(`${cat.title}: ${list}`, { font: 'F1', size: 10, leading: 14 });
  }

  // Projects
  drawSectionHeader('Projects');
  for (const project of projectsData.projects) {
    if (project.isTemplate) continue;
    drawText(`${project.title} (${project.techStack.join(', ')})`, {
      font: 'F2',
      size: 10,
      leading: 13,
    });
    for (const line of wrapText(project.summary, 88)) {
      drawText(line, { font: 'F1', size: 9.5, leading: 13 });
    }
    for (const feature of project.features) {
      for (const line of wrapText(`* ${feature}`, 84)) {
        drawText(line, { font: 'F1', size: 9.5, x: 58, leading: 12.5 });
      }
    }
  }

  // Leadership
  drawSectionHeader('Leadership & Activities');
  for (const item of leadershipData.activities) {
    drawText(`${item.role} - ${item.organization} (${item.period})`, {
      font: 'F2',
      size: 10,
      leading: 13,
    });
    for (const line of wrapText(item.description, 88)) {
      drawText(line, { font: 'F1', size: 9.5, leading: 13 });
    }
  }

  const streamContent = ops.join('\n');
  const encoder = new TextEncoder();
  const streamByteLength = encoder.encode(streamContent).length;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamByteLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = personalInfo.resumeFileName || 'Resume.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
