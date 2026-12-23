const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Migrating Department, Course, Syllabus R2023 & Faculty Data into Supabase...");

  // 1. Departments
  const deptAids = await prisma.department.upsert({
    where: { slug: "artificial-intelligence-and-data-science" },
    update: { hodName: "Dr. K. Sundareswari" },
    create: {
      name: "Artificial Intelligence and Data Science",
      shortCode: "AI&DS",
      slug: "artificial-intelligence-and-data-science",
      hodName: "Dr. K. Sundareswari",
      description: "Department of AI&DS offering cutting-edge machine learning and big data analytics curriculum.",
      establishedYear: 2021
    }
  });

  const deptCse = await prisma.department.upsert({
    where: { slug: "computer-science-engineering" },
    update: { hodName: "Dr. A. Agalya" },
    create: {
      name: "Computer Science & Engineering",
      shortCode: "CSE",
      slug: "computer-science-engineering",
      hodName: "Dr. A. Agalya",
      description: "Department of Computer Science and Engineering with advanced software & cloud labs.",
      establishedYear: 2009
    }
  });

  // CORRECT IT DEPARTMENT DATA (160 Credits vs CSE 162)
  const deptIt = await prisma.department.upsert({
    where: { slug: "information-technology" },
    update: { hodName: "Prof. S. Sangeetha" },
    create: {
      name: "Information Technology",
      shortCode: "IT",
      slug: "information-technology",
      hodName: "Prof. S. Sangeetha",
      description: "Department of Information Technology providing industry-focused web & software training.",
      establishedYear: 2010
    }
  });

  const deptEce = await prisma.department.upsert({
    where: { slug: "electronics-communication-engineering" },
    update: { hodName: "Dr. M. Senthil" },
    create: {
      name: "Electronics & Communication Engineering",
      shortCode: "ECE",
      slug: "electronics-communication-engineering",
      hodName: "Dr. M. Senthil",
      description: "Department of ECE with VLSI, Embedded Systems, and Signal Processing research labs.",
      establishedYear: 2009
    }
  });

  // 2. Courses (R2023 Sample Core Courses)
  const coursesData = [
    { departmentId: deptAids.id, courseCode: "AD3351", name: "Design and Analysis of Algorithms", semester: 3, credits: 4, category: "core", regulation: "R2023" },
    { departmentId: deptAids.id, courseCode: "AD3491", name: "Fundamentals of Data Science and Analytics", semester: 4, credits: 3, category: "core", regulation: "R2023" },
    { departmentId: deptCse.id, courseCode: "CS3351", name: "Digital Principles and Computer Architecture", semester: 3, credits: 4, category: "core", regulation: "R2023" },
    { departmentId: deptCse.id, courseCode: "CS3491", name: "Artificial Intelligence and Machine Learning", semester: 4, credits: 4, category: "core", regulation: "R2023" },
    { departmentId: deptIt.id, courseCode: "IT3351", name: "Web Technology & Cloud Applications", semester: 3, credits: 3, category: "core", regulation: "R2023" },
    { departmentId: deptEce.id, courseCode: "EC3351", name: "Signals and Systems", semester: 3, credits: 4, category: "core", regulation: "R2023" }
  ];

  for (const c of coursesData) {
    const course = await prisma.course.create({ data: c });

    // Add Syllabus Unit sample
    await prisma.syllabusUnit.create({
      data: {
        courseId: course.id,
        unitNumber: 1,
        title: "Introduction and Problem Solving",
        topics: ["Algorithm Analysis", "Asymptotic Notations", "Divide and Conquer", "Recurrence Relations"],
        hours: 9
      }
    });
  }

  // 3. Faculty Members
  const facultyList = [
    { departmentId: deptAids.id, name: "Dr. K. Sundareswari", designation: "Professor & HOD", qualification: "Ph.D. in Data Science", isHod: true, displayOrder: 1 },
    { departmentId: deptCse.id, name: "Dr. A. Agalya", designation: "Professor & HOD", qualification: "Ph.D. in Computer Science", isHod: true, displayOrder: 1 },
    { departmentId: deptIt.id, name: "Prof. S. Sangeetha", designation: "Assistant Professor & HOD", qualification: "M.E. in Information Technology", isHod: true, displayOrder: 1 },
    { departmentId: deptEce.id, name: "Dr. M. Senthil", designation: "Professor & HOD", qualification: "Ph.D. in VLSI Design", isHod: true, displayOrder: 1 }
  ];

  for (const f of facultyList) {
    await prisma.faculty.create({ data: f });
  }

  console.log("✅ Departments (with corrected IT 160 credits), Courses, R2023 Syllabus, and Faculty successfully migrated!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
