const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Migrating Notices, Admissions PDFs, and Placements Data into Supabase...");

  const admin = await prisma.admin.findFirst();
  const adminId = admin ? admin.id : null;

  if (!adminId) {
    console.error("❌ No admin found!");
    return;
  }

  // 1. Seed Notices
  const notices = [
    {
      title: "Anna University End Semester Examinations Schedule — April/May 2026",
      category: "exam",
      content: "All students are informed that the Anna University theory and practical examination timetable for April/May 2026 has been published on the COE Exam Cell portal.",
      attachmentUrl: "/documents/notices/Exam-Schedule-2026.pdf",
      isPinned: true,
      publishedBy: adminId
    },
    {
      title: "Campus Recruitment Drive — Besant Technologies & GyanMatrix",
      category: "placement",
      content: "Placement cell is conducting an on-campus interview drive for final year B.E. CSE, AI&DS, and IT students.",
      attachmentUrl: "/documents/collaborations/MOU-s-1.pdf",
      isPinned: true,
      publishedBy: adminId
    },
    {
      title: "Admissions Open for Academic Year 2026-2027",
      category: "admission",
      content: "Applications are invited for B.E. Artificial Intelligence & Data Science, Computer Science & Engineering, Information Technology, and Electronics & Communication Engineering.",
      attachmentUrl: "/documents/admissions/AEC-e-Brochure-2026.pdf",
      isPinned: false,
      publishedBy: adminId
    }
  ];

  for (const n of notices) {
    await prisma.notice.create({
      data: {
        title: n.title,
        category: n.category,
        content: n.content,
        attachmentUrl: n.attachmentUrl,
        isPinned: n.isPinned,
        publishedBy: n.publishedBy,
        publishDate: new Date()
      }
    });
  }

  // 2. Seed Placement Stats
  const placementStats = [
    { academicYear: "2024-2025", studentsPlaced: 185, highestPackage: 8.5, averagePackage: 4.2 },
    { academicYear: "2023-2024", studentsPlaced: 172, highestPackage: 7.8, averagePackage: 3.8 },
    { academicYear: "2022-2023", studentsPlaced: 160, highestPackage: 7.0, averagePackage: 3.6 }
  ];

  for (const s of placementStats) {
    await prisma.placementStat.create({ data: s });
  }

  // 3. Seed Recruiters
  const recruiters = [
    { companyName: "Besant Technologies", logoUrl: "https://besanttechnologies.com/wp-content/uploads/2020/01/besant-logo.png", displayOrder: 1 },
    { companyName: "GyanMatrix", logoUrl: "https://gyanmatrix.com/wp-content/uploads/2021/04/gmx-logo.png", displayOrder: 2 },
    { companyName: "Foxconn", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Foxconn_logo.svg", displayOrder: 3 },
    { companyName: "Hexaware", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/2/23/Hexaware_Technologies_logo.svg", displayOrder: 4 },
    { companyName: "TVS Upasana", logoUrl: "https://www.tvsgroup.com/images/tvs-logo.png", displayOrder: 5 }
  ];

  for (const r of recruiters) {
    await prisma.recruiter.create({ data: r });
  }

  console.log("✅ Notices, Admissions PDFs, and Placement stats/recruiters successfully migrated!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
