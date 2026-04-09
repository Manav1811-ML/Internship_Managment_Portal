const db = require("../models");
const NOCRequest = db.nocRequest;
const InternshipRequest = db.internshipRequest;
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// Student Requests NOC
exports.requestNOC = (req, res) => {
    const nocRequest = new NOCRequest({
        internship: req.body.internshipId,
        student: req.body.studentId, // From auth / frontend
        status: "Pending"
    });

    nocRequest.save((err, data) => {
        if (err) return res.status(500).send({ message: err });
        res.status(201).send({ message: "NOC Requested successfully!", data });
    });
};

// Coordinator Review All NOC Requests
exports.getNOCRequests = (req, res) => {
    NOCRequest.find({})
        .populate("internship", "companyName companyAddress startDate endDate duration")
        .populate("student", "enrollmentNo course semester")
        .exec((err, requests) => {
            if (err) return res.status(500).send({ message: err });
            res.status(200).send(requests);
        });
};

// Coordinator Approve and Generate PDF
exports.approveNOC = (req, res) => {
    const nocId = req.params.id;
    NOCRequest.findById(nocId)
        .populate("internship")
        .populate("student")
        .exec((err, noc) => {
            if (err || !noc) return res.status(500).send({ message: "NOC Request not found." });

            const pdfPath = `uploads/nocs/NOC-${noc.student.enrollmentNo}-${Date.now()}.pdf`;
            const doc = new PDFDocument();

            doc.pipe(fs.createWriteStream(pdfPath));

            // Generate Professional NOC Content
            doc.fontSize(20).text("NO OBJECTION CERTIFICATE", { align: "center" });
            doc.moveDown();
            doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
            doc.moveDown();
            doc.text(`To,`, { align: "left" });
            doc.text(`${noc.internship.companyName}`, { align: "left" });
            doc.text(`${noc.internship.companyAddress}`, { align: "left" });
            doc.moveDown();
            doc.text(`This is to certify that Mr./Ms. ${noc.student.enrollmentNo} is a student of ${noc.student.course}, Semester ${noc.student.semester} at CHARUSAT.`, { align: "left" });
            doc.moveDown();
            doc.text(`The University has No Objection to the student undertaking an internship with your esteemed organization for the duration of ${noc.internship.duration}.`, { align: "left" });
            doc.moveDown();
            doc.text(`Coordinator Signature: ____________________`, { align: "right" });
            doc.text(`(University Seal)`, { align: "right" });

            doc.end();

            // Update DB Status
            noc.status = "Approved";
            noc.nocPdfPath = pdfPath;
            noc.issuedAt = new Date();
            noc.save(err => {
                if (err) return res.status(500).send({ message: err });
                res.status(200).send({ message: "NOC Approved and PDF Generated Successfully!", pdfPath });
            });
        });
};
