import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function fetchImageBytes(imageUrlOrPath) {
  try {
    if (!imageUrlOrPath) return null;
    if (imageUrlOrPath.startsWith('http')) {
      const res = await axios.get(imageUrlOrPath, { responseType: 'arraybuffer' });
      return new Uint8Array(res.data);
    }
    const fullPath = path.isAbsolute(imageUrlOrPath)
      ? imageUrlOrPath
      : path.join(__dirname, '../../', imageUrlOrPath.replace(/^\/+/, ''));
    const data = await fs.readFile(fullPath);
    return new Uint8Array(data);
  } catch (e) {
    console.warn('Failed to fetch certificate template image:', e.message);
    return null;
  }
}

export async function generateCertificatePdf({ participantName, event }) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // A4 landscape
  const { width, height } = page.getSize();

  // Background image (Canva template exported as PNG/JPG placed in uploads or URL)
  const bgBytes = await fetchImageBytes(event.certTemplateImagePath || event.certTemplateImageUrl);
  if (bgBytes) {
    try {
      let bgImage;
      if (bgBytes[0] === 0x89 && bgBytes[1] === 0x50) {
        bgImage = await pdfDoc.embedPng(bgBytes);
      } else {
        bgImage = await pdfDoc.embedJpg(bgBytes);
      }
      const bgDims = bgImage.scaleToFit(width, height);
      page.drawImage(bgImage, {
        x: (width - bgDims.width) / 2,
        y: (height - bgDims.height) / 2,
        width: bgDims.width,
        height: bgDims.height,
      });
    } catch (e) {
      // Continue without background
    }
  }

  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontBody = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Title
  const title = 'Certificate of Participation';
  const titleSize = 28;
  const titleWidth = font.widthOfTextAtSize(title, titleSize);
  page.drawText(title, {
    x: (width - titleWidth) / 2,
    y: height - 140,
    size: titleSize,
    font,
    color: rgb(0.2, 0.2, 0.2),
  });

  // Body text
  const body = `${participantName} has successfully participated in the ${event.type} "${event.title}" held on ${new Date(event.date).toLocaleDateString()}.`;
  const bodySize = 14;
  const bodyWidth = fontBody.widthOfTextAtSize(body, bodySize);
  page.drawText(body, {
    x: (width - bodyWidth) / 2,
    y: height - 200,
    size: bodySize,
    font: fontBody,
    color: rgb(0.15, 0.15, 0.15),
  });

  // Org & Signature
  const org = config.cert.orgName;
  const sigName = config.cert.signatureName;
  const sigTitle = config.cert.signatureTitle;

  page.drawText(org, { x: 60, y: 80, size: 12, font: fontBody, color: rgb(0.1, 0.1, 0.1) });
  const sigBlock = `${sigName}\n${sigTitle}`;
  page.drawText(sigBlock, { x: width - 220, y: 100, size: 12, font: fontBody, color: rgb(0.1, 0.1, 0.1), lineHeight: 14 });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}
