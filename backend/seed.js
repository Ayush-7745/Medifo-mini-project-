const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// Connect to DB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medinfo');
    console.log('MongoDB Connected for seeding...');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const Medicine = require('./models/Medicine');

const medicines = [
  // ─── Pharmaceutical ───────────────────────────────────────────
  {
    medicineName: 'paracetamol',
    category: 'Pharmaceutical',
    composition: 'Paracetamol (Acetaminophen) 500mg',
    uses: 'Used to relieve mild to moderate pain such as headache, toothache, backache, and to reduce fever.',
    dosage: 'Adults: 1–2 tablets (500mg–1g) every 4–6 hours. Maximum 4g per day. Children: consult a doctor.',
    sideEffects: 'Rare but may include skin rash, nausea, liver damage (with overdose).',
    precautions: 'Do not exceed recommended dose. Avoid alcohol. Use with caution in liver disease.',
    warnings: 'Overdose can cause serious liver damage. Keep out of reach of children.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },
  {
    medicineName: 'ibuprofen',
    category: 'Pharmaceutical',
    composition: 'Ibuprofen 400mg',
    uses: 'Used to relieve pain, reduce inflammation, and lower fever. Effective for arthritis, menstrual cramps, and headaches.',
    dosage: 'Adults: 200–400mg every 4–6 hours. Do not exceed 1200mg per day without medical supervision.',
    sideEffects: 'Upset stomach, nausea, heartburn. Rarely, serious stomach ulcers or kidney problems.',
    precautions: 'Take with food or milk. Avoid if you have stomach ulcers or kidney disease. Not for children under 6 months.',
    warnings: 'Long-term use can increase risk of heart attack or stroke. Avoid in third trimester of pregnancy.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },
  {
    medicineName: 'aspirin',
    category: 'Pharmaceutical',
    composition: 'Acetylsalicylic Acid 325mg',
    uses: 'Pain reliever, fever reducer, and anti-inflammatory. Also used to prevent heart attacks and strokes.',
    dosage: 'Pain/Fever: 325–650mg every 4–6 hours. Heart protection: 75–100mg once daily (low-dose).',
    sideEffects: 'Stomach upset, heartburn, nausea. Increased bleeding risk.',
    precautions: 'Do not give to children under 16 (risk of Reye\'s syndrome). Avoid with blood thinners.',
    warnings: 'Can cause serious stomach bleeding. Stop use and consult doctor if ringing in ears occurs.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },
  {
    medicineName: 'amoxicillin',
    category: 'Pharmaceutical',
    composition: 'Amoxicillin Trihydrate 500mg',
    uses: 'Antibiotic used to treat bacterial infections including ear infections, pneumonia, strep throat, and urinary tract infections.',
    dosage: 'Adults: 250–500mg every 8 hours or 500–875mg every 12 hours for 7–10 days.',
    sideEffects: 'Diarrhea, stomach upset, skin rash. Rare severe allergic reactions.',
    precautions: 'Complete the full course. Tell your doctor about penicillin allergy.',
    warnings: 'Serious allergic reaction (anaphylaxis) is possible. Overuse contributes to antibiotic resistance.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },
  {
    medicineName: 'metformin',
    category: 'Pharmaceutical',
    composition: 'Metformin Hydrochloride 500mg',
    uses: 'First-line medication for type 2 diabetes. Helps control blood sugar levels.',
    dosage: 'Starting dose: 500mg twice daily with meals. Can be increased up to 2000–2500mg daily.',
    sideEffects: 'Nausea, vomiting, diarrhea, stomach upset. Usually improves over time.',
    precautions: 'Take with food. Avoid alcohol. Monitor kidney function regularly.',
    warnings: 'Rare but serious: lactic acidosis. Stop before contrast dye procedures.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },
  {
    medicineName: 'amlodipine',
    category: 'Pharmaceutical',
    composition: 'Amlodipine Besylate 5mg',
    uses: 'Used to treat high blood pressure (hypertension) and chest pain (angina).',
    dosage: 'Hypertension: 5mg once daily. May be increased to 10mg once daily.',
    sideEffects: 'Swelling of ankles/feet, flushing, dizziness, palpitations.',
    precautions: 'Do not abruptly stop. Monitor blood pressure regularly.',
    warnings: 'May cause low blood pressure. Use caution when driving or operating machinery.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },
  {
    medicineName: 'omeprazole',
    category: 'Pharmaceutical',
    composition: 'Omeprazole 20mg',
    uses: 'Used to treat acid reflux (GERD), stomach ulcers, and Zollinger-Ellison syndrome.',
    dosage: 'GERD: 20mg once daily before meal for 4–8 weeks. Ulcers: 20–40mg daily.',
    sideEffects: 'Headache, nausea, diarrhea, abdominal pain.',
    precautions: 'Long-term use may reduce magnesium levels. Consult doctor if symptoms persist.',
    warnings: 'Not intended for immediate relief of heartburn. Risk of C. difficile infection with prolonged use.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },
  {
    medicineName: 'cetirizine',
    category: 'Pharmaceutical',
    composition: 'Cetirizine Hydrochloride 10mg',
    uses: 'Antihistamine used to relieve allergy symptoms such as runny nose, sneezing, itchy eyes.',
    dosage: 'Adults: 10mg once daily. Children 6–11 years: 5mg once daily.',
    sideEffects: 'Drowsiness, dry mouth, fatigue.',
    precautions: 'Avoid driving if drowsy. Use with caution in kidney disease.',
    warnings: 'May impair alertness. Avoid alcohol.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Verified Information'
  },

  // ─── Home Remedies ────────────────────────────────────────────
  {
    medicineName: 'ginger tea',
    category: 'Home Remedies',
    composition: 'Fresh Ginger Root, Water, Honey (optional)',
    uses: 'Relieves nausea, indigestion, sore throat, and common cold symptoms. Anti-inflammatory properties.',
    dosage: '1–2 cups daily. Steep fresh ginger slices in hot water for 10 minutes.',
    sideEffects: 'May cause heartburn in large amounts. Generally safe.',
    precautions: 'Use in moderation during pregnancy. Avoid with blood thinners at high doses.',
    warnings: 'Not a substitute for medical treatment. Consult a doctor for persistent symptoms.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Home Remedy'
  },
  {
    medicineName: 'turmeric milk',
    category: 'Home Remedies',
    composition: 'Turmeric (Curcumin), Warm Milk, Black Pepper',
    uses: 'Anti-inflammatory, antioxidant. Used for joint pain, cold relief, sleep improvement.',
    dosage: '1 glass (8 oz) warm milk with 1/2–1 teaspoon turmeric, once daily before bedtime.',
    sideEffects: 'May cause stomach upset in large amounts. Stains clothing.',
    precautions: 'Avoid high doses during pregnancy. May interact with blood thinning drugs.',
    warnings: 'Not a replacement for prescribed medications. Consult a doctor for chronic conditions.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Home Remedy'
  },
  {
    medicineName: 'honey lemon water',
    category: 'Home Remedies',
    composition: 'Honey, Fresh Lemon Juice, Warm Water',
    uses: 'Soothes sore throat, boosts immunity, aids digestion, and helps with cough.',
    dosage: '1 cup warm water with 1 tablespoon honey and juice of half a lemon. 1–2 times daily.',
    sideEffects: 'Lemon can erode tooth enamel if consumed in excess.',
    precautions: 'Do not give honey to children under 1 year old (risk of botulism).',
    warnings: 'Not suitable for diabetics in large amounts due to honey content.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Home Remedy'
  },

  // ─── Ayurvedic ────────────────────────────────────────────────
  {
    medicineName: 'ashwagandha',
    category: 'Ayurvedic',
    composition: 'Withania somnifera root extract 300–600mg',
    uses: 'Adaptogen used to reduce stress, anxiety, and fatigue. Supports immunity and thyroid health.',
    dosage: '300–600mg standardized extract once or twice daily with water or milk.',
    sideEffects: 'Stomach upset, diarrhea at high doses. May cause drowsiness.',
    precautions: 'Avoid during pregnancy. Use with caution in thyroid disorders.',
    warnings: 'Not for children. May interact with immunosuppressants and thyroid medications.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Ayurvedic Verified'
  },
  {
    medicineName: 'triphala',
    category: 'Ayurvedic',
    composition: 'Equal parts Amalaki (Amla), Bibhitaki, Haritaki',
    uses: 'Digestive tonic, detoxifier, antioxidant. Used for constipation, eye health, and immunity.',
    dosage: '1–2 teaspoons of powder in warm water before bedtime, or as capsules 500mg twice daily.',
    sideEffects: 'May cause loose stools or diarrhea initially. Rare stomach cramps.',
    precautions: 'Start with low dose. Avoid during diarrhea. Use with caution in pregnancy.',
    warnings: 'Not for prolonged use without medical supervision.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Ayurvedic Verified'
  },
  {
    medicineName: 'neem',
    category: 'Ayurvedic',
    composition: 'Azadirachta indica leaf or bark extract',
    uses: 'Antibacterial, antifungal. Used for skin disorders, blood purification, dental hygiene.',
    dosage: 'Capsules: 500mg twice daily. Neem tea: 1 cup daily.',
    sideEffects: 'Bitter taste. May lower blood sugar levels. Upset stomach at high doses.',
    precautions: 'Avoid in pregnancy (may cause miscarriage). Do not give to infants.',
    warnings: 'Neem oil should NOT be consumed internally. Toxic in large amounts.',
    verifiedSource: 'Medinfo Database',
    verificationLabel: 'Ayurvedic Verified'
  }
];

const seedDB = async () => {
  await connectDB();

  console.log('Clearing existing medicines...');
  await Medicine.deleteMany({});

  console.log('Inserting medicine seed data...');
  await Medicine.insertMany(medicines);

  console.log(`✅ Seeded ${medicines.length} medicines successfully!`);
  mongoose.disconnect();
};

seedDB();
