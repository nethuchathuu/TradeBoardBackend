const mongoose = require("mongoose");
require("dotenv").config();

const JobRequest = require("./models/JobRequest");

const sampleJobs = [
  {
    title: "Leaking kitchen tap needs repair",
    description:
      "The kitchen tap has been dripping constantly for the past week. It's a mixer tap and the leak seems to be coming from the base. Need a qualified plumber to fix or replace it.",
    category: "Plumbing",
    location: "Colombo 03",
    contactName: "Kamal Perera",
    contactEmail: "kamal.perera@gmail.com",
    contactNumber: "0771234567",
    status: "Open",
  },
  {
    title: "Full house rewiring needed",
    description:
      "Looking for a certified electrician to rewire a 3-bedroom house. The current wiring is old and needs to be brought up to current standards.",
    category: "Electrical",
    location: "Kandy",
    contactName: "Nimali Silva",
    contactEmail: "nimali.silva@gmail.com",
    contactNumber: "0719876543",
    status: "Open",
  },
  {
    title: "Living room and hallway painting",
    description:
      "Need a painter to paint the living room and hallway. Walls need to be prepped, filled, and given two coats of emulsion. Ceilings are fine.",
    category: "Painting",
    location: "Galle",
    contactName: "Ruwan Fernando",
    contactEmail: "ruwan.fernando@gmail.com",
    contactNumber: "0755554444",
    status: "In Progress",
  },
  {
    title: "Custom built-in wardrobe for bedroom",
    description:
      "Looking for a joiner to build a floor-to-ceiling built-in wardrobe with sliding doors. Preferably in teak or mahogany finish.",
    category: "Joinery",
    location: "Negombo",
    contactName: "Chamari Bandara",
    contactEmail: "chamari.b@gmail.com",
    contactNumber: "0723332222",
    status: "Open",
  },
  {
    title: "Bathroom water pipe replacement",
    description:
      "Need to replace an old PVC pipe in the bathroom which is leaking. Must be a registered plumber.",
    category: "Plumbing",
    location: "Dehiwala",
    contactName: "Sunil Rathnayake",
    contactEmail: "sunil.r@gmail.com",
    contactNumber: "0779998888",
    status: "Closed",
  },
  {
    title: "Garden fence repair after storm",
    description:
      "Two fence panels blew down during the last heavy rain. Need a joiner to replace the panels and reinforce the posts.",
    category: "Joinery",
    location: "Matara",
    contactName: "Kasun Jayasuriya",
    contactEmail: "kasun.j@gmail.com",
    contactNumber: "0711112222",
    status: "Open",
  },
  {
    title: "Install new light fixtures in kitchen",
    description:
      "Want to replace the old fluorescent tube light in the kitchen with 4 recessed LED downlights. Need an electrician to do the wiring and installation safely.",
    category: "Electrical",
    location: "Nugegoda",
    contactName: "Amila Dissanayake",
    contactEmail: "amila.dissanayake@gmail.com",
    contactNumber: "0788887777",
    status: "In Progress",
  },
  {
    title: "Exterior house painting - front facade",
    description:
      "The front of our house needs repainting. It's a roughcast finish and needs a quality masonry paint. Scaffolding will likely be needed for the upper level.",
    category: "Painting",
    location: "Moratuwa",
    contactName: "Dilini Weerasinghe",
    contactEmail: "dilini.w@gmail.com",
    contactNumber: "0766665555",
    status: "Open",
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await JobRequest.deleteMany({});
    console.log("🗑️  Cleared existing job requests");

    const created = await JobRequest.insertMany(sampleJobs);
    console.log(`🌱 Seeded ${created.length} job requests`);

    await mongoose.connection.close();
    console.log("👋 Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDB();
