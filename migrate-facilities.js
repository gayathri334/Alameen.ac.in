const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Migrating Facilities, Activities & Media to Supabase Database...");

  const catLibrary = await prisma.mediaCategory.upsert({
    where: { slug: "library-gallery" },
    update: {},
    create: { name: "Library Gallery", slug: "library-gallery" }
  });

  const catNss = await prisma.mediaCategory.upsert({
    where: { slug: "nss-yrc-gallery" },
    update: {},
    create: { name: "NSS & YRC Gallery", slug: "nss-yrc-gallery" }
  });

  const admin = await prisma.admin.findFirst();
  const adminId = admin ? admin.id : null;

  if (!adminId) {
    console.error("❌ No admin found!");
    return;
  }

  const facilityLibrary = await prisma.facility.upsert({
    where: { slug: "library" },
    update: {},
    create: {
      name: "Central Library",
      slug: "library",
      overviewText: "The Central Library at Al-Ameen Engineering College serves as a hub of knowledge and learning, offering an extensive collection of academic resources, digital subscriptions, and a spacious reading environment to support student and faculty research.",
      stats: { carpet_area: "403.35 sqm", seating_capacity: 150, volumes: 20285, titles: 4513 }
    }
  });

  const facilityNss = await prisma.facility.upsert({
    where: { slug: "nss-yrc" },
    update: {},
    create: {
      name: "NSS & Youth Red Cross",
      slug: "nss-yrc",
      overviewText: "The NSS and YRC units at Al-Ameen Engineering College instill social responsibility, community service, disaster relief training, and humanitarian values among student volunteers.",
      stats: { active_volunteers: 250, annual_camps: 6, blood_units_donated: 120 }
    }
  });

  // Seed Library Interior Photos
  const libImages = [
    { url: "/documents/library/SRE_1042.jpeg", alt: "Department-labeled book shelves with CSE & ECE students reading", caption: "Department-labeled book shelves" },
    { url: "/documents/library/SRE_1010.jpeg", alt: "Wide book stack aisle with student standing and reading", caption: "Central Book Stacks Aisle" },
    { url: "/documents/library/SRE_1028.jpeg", alt: "Book stack aisle showing Civil and Computer Science Engineering organized shelving", caption: "Organized Engineering Shelving" },
    { url: "/documents/library/Digital-Section.jpeg", alt: "Digital Section room with computer workstations", caption: "Digital Section & E-Journals Workstations" }
  ];

  for (let i = 0; i < libImages.length; i++) {
    const item = libImages[i];
    await prisma.mediaItem.create({
      data: {
        categoryId: catLibrary.id,
        fileUrl: item.url,
        fileType: "image",
        altText: item.alt,
        caption: item.caption,
        displayOrder: i + 1,
        uploadedBy: adminId
      }
    });
  }

  // Seed NSS Activities
  const nssActivities = [
    {
      title: "Blood Donation Camp",
      academicYear: "AY 2023-2024",
      description: "Organized in association with Government Hospital blood bank. Over 120 units of blood collected from student volunteers.",
      images: [
        "/documents/nss-yrc/nss-blood-1.jpg",
        "/documents/nss-yrc/nss-blood-2.jpg",
        "/documents/nss-yrc/nss-blood-3.jpg"
      ]
    },
    {
      title: "Awareness Activity — Health & Hygiene",
      academicYear: "AY 2023-2024",
      description: "School outreach program educating rural school children on personal hygiene and health practices.",
      images: [
        "/documents/nss-yrc/nss-awareness-1.jpg",
        "/documents/nss-yrc/nss-awareness-2.jpg",
        "/documents/nss-yrc/nss-awareness-3.jpg"
      ]
    }
  ];

  for (const act of nssActivities) {
    const activity = await prisma.facilityActivity.create({
      data: {
        facilityId: facilityNss.id,
        title: act.title,
        academicYear: act.academicYear,
        description: act.description,
        venue: "AEC Campus",
        inchargeName: "Mrs. Devakumari",
        inchargeDepartment: "Science & Humanities"
      }
    });

    for (let j = 0; j < act.images.length; j++) {
      const imgUrl = act.images[j];
      const mediaItem = await prisma.mediaItem.create({
        data: {
          categoryId: catNss.id,
          fileUrl: imgUrl,
          fileType: "image",
          altText: act.title,
          caption: `${act.title} - Photo ${j + 1}`,
          displayOrder: j + 1,
          uploadedBy: adminId
        }
      });

      await prisma.facilityActivityMedia.create({
        data: {
          activityId: activity.id,
          mediaItemId: mediaItem.id,
          displayOrder: j + 1
        }
      });
    }
  }

  console.log("✅ Facilities & Gallery content successfully migrated!");
}

main().catch(console.error).finally(() => prisma.$disconnect());
