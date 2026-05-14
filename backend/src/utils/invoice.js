// PDF Invoice Generation Utility
const PDFDocument = require('pdfkit');
const fs = require('fs');

const generateInvoicePDF = (bookingData) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const filename = `invoice_${bookingData.bookingId}_${Date.now()}.pdf`;
      const filepath = `./uploads/${filename}`;

      const stream = fs.createWriteStream(filepath);

      doc.pipe(stream);

      // Header
      doc.fontSize(20).font('Helvetica-Bold').text('INVOICE', 100, 50);
      doc.fontSize(10).font('Helvetica').text(`Invoice #: ${bookingData.bookingId}`, 100, 100);
      doc.text(`Date: ${new Date().toLocaleDateString()}`, 100, 120);
      doc.text(`Status: ${bookingData.status}`, 100, 140);

      // Booking Details
      doc.fontSize(12).font('Helvetica-Bold').text('Booking Details', 100, 180);
      doc.fontSize(10).font('Helvetica');
      
      if (bookingData.pickupLocation) {
        doc.text(`From: ${bookingData.pickupLocation}`, 100, 210);
        doc.text(`To: ${bookingData.dropoffLocation}`, 100, 230);
        doc.text(`Vehicle Type: ${bookingData.vehicleType}`, 100, 250);
      }

      if (bookingData.vehicleType && bookingData.vehicleType.includes('rental')) {
        doc.text(`Rental Period: ${bookingData.startDate} to ${bookingData.endDate}`, 100, 270);
      }

      // Price Breakdown
      doc.fontSize(12).font('Helvetica-Bold').text('Price Breakdown', 100, 320);
      doc.fontSize(10).font('Helvetica');
      
      const y = 350;
      doc.text('Item', 100, y);
      doc.text('Amount', 400, y);
      
      doc.moveTo(100, y + 10).lineTo(500, y + 10).stroke();
      
      let currentY = y + 30;
      doc.text('Base Fare', 100, currentY);
      doc.text(`€${bookingData.basePrice || 0}`, 400, currentY);
      
      currentY += 20;
      if (bookingData.surcharges) {
        doc.text('Surcharges', 100, currentY);
        doc.text(`€${bookingData.surcharges}`, 400, currentY);
        currentY += 20;
      }
      
      if (bookingData.insurance) {
        doc.text('Insurance', 100, currentY);
        doc.text(`€${bookingData.insurance}`, 400, currentY);
        currentY += 20;
      }

      doc.moveTo(100, currentY).lineTo(500, currentY).stroke();
      currentY += 15;

      doc.fontSize(12).font('Helvetica-Bold');
      doc.text('Total', 100, currentY);
      doc.text(`€${bookingData.finalPrice || bookingData.totalCost || 0}`, 400, currentY);

      // Footer
      doc.fontSize(8).font('Helvetica');
      doc.text('Thank you for your booking!', 100, 700, { align: 'center' });
      doc.text('This is an automated invoice. No signature required.', 100, 720, { align: 'center' });

      doc.end();

      stream.on('finish', () => {
        resolve(filepath);
      });
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { generateInvoicePDF };
