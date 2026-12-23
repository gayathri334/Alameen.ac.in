import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Migrating Facilities, Activities & Media to Supabase Database...");

  // 1. Seed Categories
  const catSports = await prisma.mediaCategory.upsert({
    where: { slug: "sports-gallery" },
    update: {},
    create: { name: "Sports Gallery", slug: "sports-gallery" }
  });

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

  // Get Admin
  const admin = await prisma.admin.findFirst();
  const adminId = admin ? admin.id : null;

  if (!adminId) {
    console.error("❌ No admin found! Run seed.ts first.");
    return;
  }

  // 2. Facilities
  const facilitySports = await prisma.facility.upsert({
    where: { slug: "sports" },
    update: {
      overviewText: "Al-Ameen Engineering College promotes physical fitness, sportsmanship, and athletic excellence. Our campus features expansive playgrounds, indoor sports facilities, outdoor courts for Cricket, Football, Volleyball, Basketball, and Badminton, alongside a dedicated modern Gymnasium.",
      stats: {
        indoor_area: "8,000 Sq.Ft",
        outdoor_area: "5 Acres",
        courts: 8
      }
    },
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
    update: {
      overviewText: "The Central Library at Al-Ameen Engineering College serves as a hub of knowledge and learning, offering an extensive collection of academic resources, digital subscriptions, and a spacious reading environment to support student and faculty research.",
      stats: {
        carpet_area: "403.35 sqm",
        seating_capacity: 150,
        volumes: 20285,
        titles: 4513
      }
    },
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
    update: {
      overviewText: "The NSS (National Service Scheme) and YRC (Youth Red Cross) units at Al-Ameen Engineering College instill social responsibility, community service, disaster relief training, and humanitarian values among student volunteers.",
      stats: {
        active_volunteers: 250,
        annual_camps: 6,
        blood_units_donated: 120
      }
    },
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

  // 3. Media Items (Library interior photos)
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

  // 4. NSS Activities & Event Media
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
    },
    {
      title: "Mini Project Display Program — 'Green India'",
      academicYear: "AY 2023-2024",
      description: "Student environmental project displays advocating clean energy, tree plantation, and eco-sustainability.",
      images: [
        "/documents/nss-yrc/nss-awareness-1.jpg"
      ]
    },
    {
      title: "Anti-Drug Pledge",
      academicYear: "AY 2024-2025",
      description: "Campus-wide pledge administration against drug abuse with participation of over 500 students and staff.",
      images: [
        "/documents/nss-yrc/nss-blood-1.jpg"
      ]
    },
    {
      title: "Dental Screening Camp",
      academicYear: "AY 2024-2025",
      description: "Free oral health checkup and consultation camp conducted by medical specialists for all campus students.",
      images: [
        "/documents/nss-yrc/nss-blood-2.jpg"
      ]
    },
    {
      title: "Yoga Training Camp",
      academicYear: "AY 2024-2025",
      description: "International Yoga Day celebration with guided wellness sessions for mental health and physical fitness.",
      images: [
        "/documents/nss-yrc/nss-awareness-2.jpg"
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

      // Create MediaItem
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

      // Link via FacilityActivityMedia
      await prisma.facilityActivityMedia.create({
        data: {
          activityId: activity.id,
          mediaItemId: mediaItem.id,
          displayOrder: j + 1
        }
      });
    }
  }

  console.log("✅ Facilities, activities, and gallery media successfully migrated into Supabase PostgreSQL!");
}

main()
  .catch((e) => {
    console.error("❌ Migration script failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
