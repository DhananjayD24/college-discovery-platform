import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const colleges = [
  { name: "IIT Bombay", location: "Mumbai" },
  { name: "IIT Delhi", location: "New Delhi" },
  { name: "IIT Madras", location: "Chennai" },
  { name: "IIT Kanpur", location: "Kanpur" },
  { name: "IIT Kharagpur", location: "Kharagpur" },

  { name: "NIT Trichy", location: "Tiruchirappalli" },
  { name: "NIT Warangal", location: "Warangal" },
  { name: "NIT Surathkal", location: "Mangalore" },
  { name: "VNIT Nagpur", location: "Nagpur" },
  { name: "MANIT Bhopal", location: "Bhopal" },

  { name: "IIIT Hyderabad", location: "Hyderabad" },
  { name: "IIIT Bangalore", location: "Bangalore" },
  { name: "IIIT Delhi", location: "New Delhi" },
  { name: "IIIT Allahabad", location: "Prayagraj" },
  { name: "IIIT Bhopal", location: "Bhopal" },

  { name: "COEP Pune", location: "Pune" },
  { name: "PICT Pune", location: "Pune" },
  { name: "PCCOE Pune", location: "Pune" },
  { name: "VJTI Mumbai", location: "Mumbai" },
  { name: "SPIT Mumbai", location: "Mumbai" },

  { name: "BITS Pilani", location: "Pilani" },
  { name: "BITS Goa", location: "Goa" },
  { name: "BITS Hyderabad", location: "Hyderabad" },
  { name: "VIT Vellore", location: "Vellore" },
  { name: "SRM Institute of Science and Technology", location: "Chennai" }
];

const courseNames = [
  "Computer Science Engineering",
  "Information Technology",
  "Electronics Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
];

const reviewComments = [
  "Excellent placement opportunities.",
  "Strong coding culture.",
  "Supportive faculty members.",
  "Good campus infrastructure.",
  "Hostels are well maintained.",
  "Great peer group and learning environment.",
];

async function main() {
  await prisma.savedCollege.deleteMany();
  await prisma.review.deleteMany();
  await prisma.placement.deleteMany();
  await prisma.course.deleteMany();
  await prisma.college.deleteMany();

  for (const collegeData of colleges) {
    const rating = Number((3.8 + Math.random() * 1.2).toFixed(1));

    const fees =
      Math.floor(Math.random() * (350000 - 80000) + 80000);

    const college = await prisma.college.create({
      data: {
        name: collegeData.name,
        location: collegeData.location,
        fees,
        rating,
        overview: `${collegeData.name} is a reputed engineering institute offering quality education and placement opportunities.`,
      },
    });

    // Courses
    await prisma.course.createMany({
      data: courseNames.map((course) => ({
        name: course,
        duration: "4 Years",
        collegeId: college.id,
      })),
    });

    // Placement
    await prisma.placement.create({
      data: {
        avgPackage: Number(
          (6 + Math.random() * 20).toFixed(1)
        ),
        highestPackage: Number(
          (20 + Math.random() * 80).toFixed(1)
        ),
        collegeId: college.id,
      },
    });

    // Reviews
    await prisma.review.createMany({
      data: Array.from({ length: 5 }).map(() => ({
        rating: Math.floor(Math.random() * 2) + 4,
        comment:
          reviewComments[
            Math.floor(Math.random() * reviewComments.length)
          ],
        collegeId: college.id,
      })),
    });
  }

  console.log("Database seeded successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });