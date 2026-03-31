// PDF generation utility - Fill A4 page completely

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePDF = async (
  element: HTMLElement,
  filename: string
): Promise<void> => {
  try {
    // Capture the element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    // A4 size in mm
    const pdfWidth = 210;
    const pdfHeight = 297;
    
    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Convert canvas to image
    const imgData = canvas.toDataURL('image/png');
    
    // Fill entire page (no margins)
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

    // Download PDF
    pdf.save(`${filename || 'invoice'}.pdf`);
  } catch (error) {
    console.error('PDF generation error:', error);
    throw error;
  }
};
