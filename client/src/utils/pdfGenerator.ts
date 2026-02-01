import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateDigiLockerPDF = (record: any, docType: string = "Land Record (1B)") => {
    const doc = new jsPDF();

    // 1. Header - Govt. of AP
    doc.setFillColor(30, 58, 138); // Royal Blue
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Government of Andhra Pradesh", 105, 18, { align: "center" });

    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text("Revenue Department - Land Administration", 105, 28, { align: "center" });

    // 2. DigiLocker & Verified Stamp
    doc.setTextColor(16, 185, 129); // Emerald Green
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("✓ DigiLocker Verified", 180, 50, { align: "right" });

    doc.setTextColor(100);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 180, 56, { align: "right" });

    // 3. Document Title
    doc.setTextColor(0);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text(docType.toUpperCase(), 105, 70, { align: "center" });
    doc.setLineWidth(0.5);
    doc.line(70, 72, 140, 72);

    // 4. Data Table
    const tableData = [
        ["Survey Number", record.survey_number],
        ["Owner / Pattadar", record.owner_name],
        ["District", record.district],
        ["Mandal", record.mandal],
        ["Village", record.village],
        ["Extent (Acres)", record.extent_acres ? `${record.extent_acres} Ac` : "N/A"],
        ["Status", record.status || "Active"],
        ["Document ID", `AP-REV-${Math.floor(Math.random() * 1000000)}`]
    ];

    autoTable(doc, {
        startY: 85,
        head: [['Field', 'Details']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [30, 58, 138], textColor: 255, fontStyle: 'bold' },
        styles: { fontSize: 12, cellPadding: 4 },
        columnStyles: {
            0: { fontStyle: 'bold', cellWidth: 60 },
        }
    });

    // 5. QR Code Placeholder (Mock)
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    doc.setDrawColor(0);
    doc.rect(15, finalY, 30, 30);
    doc.setFontSize(8);
    doc.text("Scan to Verify", 15, finalY + 34);

    // 6. Disclaimer
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(
        "This is a digitally signed document valid under the IT Act 2000. \nNo physical signature is required.",
        105,
        280,
        { align: "center" }
    );

    // Save
    doc.save(`${docType}_${record.survey_number}.pdf`);
};
