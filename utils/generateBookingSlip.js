const PDFDocument = require('pdfkit');

const generateBookingSlip = (booking, res) => {
  const doc = new PDFDocument({ margin: 50 });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename=booking-slip-${booking._id}.pdf`
  );

  doc.pipe(res);

  doc.fontSize(20).text('Hostel Booking Slip', { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text(`Booking ID: ${booking._id}`);
  doc.text(`Student Name: ${booking.userId ? booking.userId.name : 'N/A'}`);
  doc.text(`Student Email: ${booking.userId ? booking.userId.email : 'N/A'}`);
  doc.text(`Room Type: ${booking.roomType}`);
  doc.text(`Price: Rs. ${booking.price}`);
  doc.text(`Payment Method: ${booking.paymentMethod}`);
  doc.text(`Payment Status: ${booking.paymentStatus}`);
  doc.text(`Advance Payment: Rs. ${booking.advancePayment}`);
  doc.text(`Approval Status: ${booking.approvalStatus}`);
  doc.text(`Booking Status: ${booking.status}`);
  doc.text(`Urgent Booking: ${booking.urgentBooking ? 'Yes' : 'No'}`);
  doc.text(`Booking Date: ${new Date(booking.bookingDate).toLocaleDateString()}`);
  doc.moveDown();

  doc.text('Facilities:', { underline: true });
  if (booking.facilities && booking.facilities.length > 0) {
    booking.facilities.forEach((facility, index) => {
      doc.text(`${index + 1}. ${facility}`);
    });
  } else {
    doc.text('No facilities listed');
  }

  doc.moveDown();
  doc.text('Thank you for choosing our hostel.', { align: 'center' });

  doc.end();
};

module.exports = generateBookingSlip;
