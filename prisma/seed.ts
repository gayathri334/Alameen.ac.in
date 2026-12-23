import { PrismaClient, AdminRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Al-Ameen Engineering College Database Seed...");

  // 1. Seed Departments
  console.log("🏢 Seeding Departments...");
  const deptAids = await prisma.department.upsert({
    where: { slug: "artificial-intelligence-and-data-science" },
    update: {},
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
    update: {},
    create: {
      name: "Computer Science & Engineering",
      shortCode: "CSE",
      slug: "computer-science-engineering",
      hodName: "Dr. A. Agalya",
      description: "Department of Computer Science and Engineering with advanced software & cloud labs.",
      establishedYear: 2009
    }
  });

  const deptIt = await prisma.department.upsert({
    where: { slug: "information-technology" },
    update: {},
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
    update: {},
    create: {
      name: "Electronics & Communication Engineering",
      shortCode: "ECE",
      slug: "electronics-communication-engineering",
      hodName: "Dr. M. Senthil",
      description: "Department of ECE with VLSI, Embedded Systems, and Signal Processing research labs.",
      establishedYear: 2009
    }
  });

  // 2. Seed Super Admin Account
  console.log("👤 Seeding Super Admin Account...");
  const adminPasswordHash = await bcrypt.hash("ChangeMeSuperAdmin2026!", 10);
  const superAdmin = await prisma.admin.upsert({
    where: { email: "admin@alameen.ac.in" },
    update: {},
    create: {
      name: "Super Administrator",
      email: "admin@alameen.ac.in",
      passwordHash: adminPasswordHash,
      role: AdminRole.super_admin,
      isActive: true
    }
  });

  // 3. Seed Media Categories
  console.log("🖼️ Seeding Media Categories...");
  const catSports = await prisma.mediaCategory.upsert({
    where: { slug: "sports-gallery" },
    update: {},
    create: {
      name: "Sports Gallery",
      slug: "sports-gallery"
    }
  });

  const catLibrary = await prisma.mediaCategory.upsert({
    where: { slug: "library-gallery" },
    update: {},
    create: {
      name: "Library Gallery",
      slug: "library-gallery"
    }
  });

  const catNss = await prisma.mediaCategory.upsert({
    where: { slug: "nss-yrc-gallery" },
    update: {},
    create: {
      name: "NSS & YRC Gallery",
      slug: "nss-yrc-gallery"
    }
  });

  const catCampus = await prisma.mediaCategory.upsert({
    where: { slug: "campus-moments" },
    update: {},
    create: {
      name: "Campus Moments",
      slug: "campus-moments"
    }
  });

  const catNptel = await prisma.mediaCategory.upsert({
    where: { slug: "nptel-certificates" },
    update: {},
    create: {
      name: "NPTEL Certificates",
      slug: "nptel-certificates"
    }
  });

  // 4. Seed Facilities
  console.log("🏛️ Seeding Facilities...");
  const facilitySports = await prisma.facility.upsert({
    where: { slug: "sports" },
    update: {},
    create: {
      name: "Sports & Athletics",
      slug: "sports",
      overviewText: "Al-Ameen Engineering College promotes physical fitness, sportsmanship, and athletic excellence. Our campus features expansive playgrounds, indoor sports facilities, outdoor courts for Cricket, Football, Volleyball, Basketball, and Badminton, alongside a dedicated modern Gymnasium.",
      stats: {
        indoor_area: "8,000 Sq.Ft",
        outdoor_area: "5 Acres",
        courts: 8
      }
    }
  });

  const facilityLibrary = await prisma.facility.upsert({
    where: { slug: "library" },
    update: {},
    create: {
      name: "Central Library",
      slug: "library",
      overviewText: "The Central Library at Al-Ameen Engineering College serves as a hub of knowledge and learning, offering an extensive collection of academic resources, digital subscriptions, and a spacious reading environment to support student and faculty research.",
      stats: {
        carpet_area: "403.35 sqm",
        seating_capacity: 150,
        volumes: 20285,
        titles: 4513
      }
    }
  });

  const facilityNss = await prisma.facility.upsert({
    where: { slug: "nss-yrc" },
    update: {},
    create: {
      name: "NSS & Youth Red Cross",
      slug: "nss-yrc",
      overviewText: "The NSS (National Service Scheme) and YRC (Youth Red Cross) units at Al-Ameen Engineering College instill social responsibility, community service, disaster relief training, and humanitarian values among student volunteers.",
      stats: {
        active_volunteers: 250,
        annual_camps: 6,
        blood_units_donated: 120
      }
    }
  });

  console.log("✅ Database seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
