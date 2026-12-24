// Run once:  npm run seed   (deletes all properties and inserts the sample ones)
import "dotenv/config";
import mongoose from "mongoose";
import Property from "./models/Property.js";

const sample = [
  { title: "Modern 5 Marla House", type: "House", purpose: "Sale", city: "Lahore", area: "DHA Phase 5",
    price: 32500000, beds: 4, baths: 4, image: "/images/p1.jpg", agent: "Ahmed Raza", phone: "0300-0000001",
    desc: "Double-storey house with a spacious lounge, modern kitchen and a small lawn. Close to schools and markets." },
  { title: "Luxury 2 Bed Apartment", type: "Flat", purpose: "Sale", city: "Lahore", area: "Gulberg III",
    price: 18500000, beds: 2, baths: 2, image: "/images/p2.jpg", agent: "Sara Khan", phone: "0300-0000002",
    desc: "Apartment on the 6th floor with city view, secure parking and 24/7 security." },
  { title: "1 Kanal Family House", type: "House", purpose: "Sale", city: "Islamabad", area: "F-10",
    price: 95000000, beds: 6, baths: 6, image: "/images/p4.jpg", agent: "Hina Malik", phone: "0300-0000003",
    desc: "Large family house with a garden, servant quarter and a double-height lounge." },
  { title: "3 Bed Flat for Rent", type: "Flat", purpose: "Rent", city: "Lahore", area: "Johar Town",
    price: 85000, beds: 3, baths: 3, image: "/images/p5.jpg", agent: "Usman Tariq", phone: "0300-0000004",
    desc: "Clean and bright flat. Gas and electricity backup included." },
  { title: "Furnished Studio Apartment", type: "Flat", purpose: "Rent", city: "Karachi", area: "Clifton",
    price: 70000, beds: 1, baths: 1, image: "/images/p6.jpg", agent: "Ayesha Noor", phone: "0300-0000005",
    desc: "Fully furnished studio near the sea view, ideal for professionals." },
  { title: "5 Marla House for Rent", type: "House", purpose: "Rent", city: "Lahore", area: "Wapda Town",
    price: 95000, beds: 3, baths: 3, image: "/images/p7.jpg", agent: "Kamran Ali", phone: "0300-0000006",
    desc: "Double-storey house on a quiet street, suitable for a small family." },
  { title: "10 Marla Corner House", type: "House", purpose: "Sale", city: "Lahore", area: "Bahria Town",
    price: 42000000, beds: 5, baths: 5, image: "/images/p4.jpg", agent: "Mariam Shah", phone: "0300-0000007",
    desc: "Well-maintained house in Bahria Town, Lahore, with easy access to shops and main roads." },
  { title: "2 Bed Flat in E-11", type: "Flat", purpose: "Sale", city: "Islamabad", area: "E-11",
    price: 16500000, beds: 2, baths: 2, image: "/images/p2.jpg", agent: "Faisal Iqbal", phone: "0300-0000008",
    desc: "Well-maintained flat in E-11, Islamabad, with easy access to shops and main roads." },
  { title: "Sea View 3 Bed Apartment", type: "Flat", purpose: "Sale", city: "Karachi", area: "DHA Phase 8",
    price: 38000000, beds: 3, baths: 3, image: "/images/p6.jpg", agent: "Bilal Ahmed", phone: "0300-0000009",
    desc: "Well-maintained flat in DHA Phase 8, Karachi, with easy access to shops and main roads." },
  { title: "Brand New 7 Marla House", type: "House", purpose: "Sale", city: "Islamabad", area: "G-13",
    price: 36000000, beds: 4, baths: 4, image: "/images/p7.jpg", agent: "Mariam Shah", phone: "0300-0000010",
    desc: "Well-maintained house in G-13, Islamabad, with easy access to shops and main roads." },
  { title: "1 Bed Flat for Rent", type: "Flat", purpose: "Rent", city: "Islamabad", area: "F-11",
    price: 55000, beds: 1, baths: 1, image: "/images/p5.jpg", agent: "Faisal Iqbal", phone: "0300-0000011",
    desc: "Well-maintained flat in F-11, Islamabad, with easy access to shops and main roads." },
  { title: "Family House for Rent", type: "House", purpose: "Rent", city: "Karachi", area: "Gulshan-e-Iqbal",
    price: 120000, beds: 4, baths: 3, image: "/images/p1.jpg", agent: "Bilal Ahmed", phone: "0300-0000012",
    desc: "Well-maintained house in Gulshan-e-Iqbal, Karachi, with easy access to shops and main roads." },
  { title: "3 Marla Starter House", type: "House", purpose: "Sale", city: "Lahore", area: "Allama Iqbal Town",
    price: 13500000, beds: 3, baths: 2, image: "/images/p7.jpg", agent: "Mariam Shah", phone: "0300-0000013",
    desc: "Well-maintained house in Allama Iqbal Town, Lahore, with easy access to shops and main roads." },
  { title: "Modern Flat near Market", type: "Flat", purpose: "Rent", city: "Lahore", area: "Model Town",
    price: 60000, beds: 2, baths: 2, image: "/images/p2.jpg", agent: "Faisal Iqbal", phone: "0300-0000014",
    desc: "Well-maintained flat in Model Town, Lahore, with easy access to shops and main roads." },
  { title: "500 Yard Luxury Villa", type: "House", purpose: "Sale", city: "Karachi", area: "DHA Phase 6",
    price: 125000000, beds: 6, baths: 7, image: "/images/p4.jpg", agent: "Bilal Ahmed", phone: "0300-0000015",
    desc: "Well-maintained house in DHA Phase 6, Karachi, with easy access to shops and main roads." },
];

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/homenest";
await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
await Property.deleteMany({});
// insert one by one (oldest first) so the first sample ends up newest in the list
for (const p of [...sample].reverse()) {
  await Property.create(p);
}
console.log(`Seeded ${sample.length} properties`);
await mongoose.disconnect();