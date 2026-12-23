const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Migrating Non-Statutory Bodies (Committees, Members & PDFs) to Supabase...");

  // 1. ICC Committee
  const icc = await prisma.committee.upsert({
    where: { slug: "internal-complaints-committee" },
    update: {
      name: "Internal Complaints Committee (ICC)",
      description: "Constituted as per Section 4 of Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 to provide a safe working environment.",
      academicYear: "AY 2024-2025",
      officeOrderPdfUrl: "/documents/non-statutory/Internal-Complaints-Committee-ICC.pdf"
    },
    create: {
      name: "Internal Complaints Committee (ICC)",
      slug: "internal-complaints-committee",
      description: "Constituted as per Section 4 of Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 to provide a safe working environment.",
      academicYear: "AY 2024-2025",
      officeOrderPdfUrl: "/documents/non-statutory/Internal-Complaints-Committee-ICC.pdf"
    }
  });

  // ICC Members
  const iccMembers = [
    { name: "Dr. A.M.J. MD. Zubair Rahman", position: "Presiding Officer", designation: "Principal", contactPhone: "9842423377", contactEmail: "principal@alameen.ac.in", displayOrder: 1 },
    { name: "Dr. P. Nalini", position: "Faculty Member", designation: "Professor / ECE", contactPhone: "9443215678", contactEmail: "nalini.ece@alameen.ac.in", displayOrder: 2 },
    { name: "Mrs. Y. Devakumari", position: "Faculty Member", designation: "Assistant Professor / S&H", contactPhone: "9876543210", contactEmail: "devakumari.sh@alameen.ac.in", displayOrder: 3 },
    { name: "Mrs. J. Manimekalai", position: "Faculty Member", designation: "Assistant Professor / CSE", contactPhone: "9123456789", contactEmail: "manimekalai.cse@alameen.ac.in", displayOrder: 4 },
    { name: "Mr. Mohamed Iqbal", position: "Non-Teaching Member", designation: "Office Superintendent", contactPhone: "9988776655", contactEmail: "iqbal.admin@alameen.ac.in", displayOrder: 5 },
    { name: "Ms. J. Mohammadha Sofia", position: "NGO / External Member", designation: "Social Worker", contactPhone: "9444455555", contactEmail: "sofia.ngo@gmail.com", displayOrder: 6 },
    { name: "Mr. K. Murkesan", position: "Non-Teaching Member", designation: "Lab Assistant / ECE", contactPhone: "9777788888", contactEmail: "murkesan@alameen.ac.in", displayOrder: 7 },
    { name: "Ms. A. Ayesha", position: "Student Member", designation: "IV Year CSE", contactPhone: "7010101010", contactEmail: "ayesha.cse21@alameen.ac.in", displayOrder: 8 },
    { name: "Mr. R. Vignesh", position: "Student Member", designation: "III Year AI&DS", contactPhone: "7020202020", contactEmail: "vignesh.aids22@alameen.ac.in", displayOrder: 9 },
    { name: "Ms. S. Kavitha", position: "Student Member", designation: "III Year ECE", contactPhone: "7030303030", contactEmail: "kavitha.ece22@alameen.ac.in", displayOrder: 10 },
    { name: "Mr. M. Mohamed Anas", position: "Student Member", designation: "II Year IT", contactPhone: "7040404040", contactEmail: "anas.it23@alameen.ac.in", displayOrder: 11 }
  ];

  // Delete existing members & recreate
  await prisma.committeeMember.deleteMany({ where: { committeeId: icc.id } });
  for (const m of iccMembers) {
    await prisma.committeeMember.create({
      data: {
        committeeId: icc.id,
        name: m.name,
        position: m.position,
        designation: m.designation,
        contactPhone: m.contactPhone,
        contactEmail: m.contactEmail,
        displayOrder: m.displayOrder
      }
    });
  }

  // 2. Women Empowerment Cell (WEC)
  await prisma.committee.upsert({
    where: { slug: "women-empowerment-cell" },
    update: {
      name: "Women Empowerment Cell (WEC)",
      description: "Empowering female students and staff through gender awareness workshops, health seminars, self-defense training, and leadership initiatives.",
      academicYear: "AY 2024-2025",
      officeOrderPdfUrl: "/documents/non-statutory/Women-Empowerment-Cell.pdf"
    },
    create: {
      name: "Women Empowerment Cell (WEC)",
      slug: "women-empowerment-cell",
      description: "Empowering female students and staff through gender awareness workshops, health seminars, self-defense training, and leadership initiatives.",
      academicYear: "AY 2024-2025",
      officeOrderPdfUrl: "/documents/non-statutory/Women-Empowerment-Cell.pdf"
    }
  });

  // 3. Communication Club
  await prisma.committee.upsert({
    where: { slug: "communication-club" },
    update: {
      name: "Communication Club",
      description: "Fostering English language proficiency, public speaking confidence, debate skills, and professional soft skills across all engineering departments.",
      academicYear: "AY 2024-2025",
      officeOrderPdfUrl: "/documents/non-statutory/Communication-Club.pdf"
    },
    create: {
      name: "Communication Club",
      slug: "communication-club",
      description: "Fostering English language proficiency, public speaking confidence, debate skills, and professional soft skills across all engineering departments.",
      academicYear: "AY 2024-2025",
      officeOrderPdfUrl: "/documents/non-statutory/Communication-Club.pdf"
    }
  });

  console.log("✅ Non-Statutory Bodies, ICC Members & PDF documents successfully migrated!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
