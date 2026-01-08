import sequelize from "./config/db.js";
import User from "./models/User.js";

async function seedDB() {
  try {
    await sequelize.sync({ force: false }); // ensure tables exist

    await User.bulkCreate([
      {
        id: "1a2b3c4d-5e6f-7g8h-9i0j-k1l2m3n4o5p6",
        name: "Admin User",
        email: "admin@example.com",
        password: "$2b$10$JligpFW6M00IGWxJDufQ.eLMrUmdS1YsemHgQKnQCbhYyRRfxM4T6",
        role: "admin",
      },
      {
        id: "2bb9e5f3-6e38-423a-8569-179aab5fce41",
        name: "CA User",
        email: "ca@example.com",
        password: "$2b$10$JligpFW6M00IGWxJDufQ.eLMrUmdS1YsemHgQKnQCbhYyRRfxM4T6",
        role: "ca",
      },
      {
        id: "d3f1e5a7-8c9b-4f6a-9c2e-1b2a3c4d5e6f",
        name: "Dev User",
        email: "developer@example.com",
        password: "$2b$10$JligpFW6M00IGWxJDufQ.eLMrUmdS1YsemHgQKnQCbhYyRRfxM4T6",
        role: "developer",
      },
    ]);

    console.log("✅ Users seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding users:", err);
  } finally {
    await sequelize.close();
  }
}

seedDB();
