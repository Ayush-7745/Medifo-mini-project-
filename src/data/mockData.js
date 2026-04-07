export const users = {
  customer: {
    id: "c1",
    name: "John Doe",
    email: "customer@test.com",
    role: "customer"
  },
  medicalStore: {
    id: "m1",
    name: "City Pharmacy",
    email: "store@test.com",
    role: "medicalStore",
    address: "123 Main St, Springfield",
    rating: 4.8,
    phone: "555-0123"
  }
};

export const medicines = [
  {
    id: "med1",
    name: "Paracetamol 500mg",
    category: "Analgesic",
    uses: "Relieves pain and fever",
    dosage: "1-2 tablets every 4-6 hours",
    sideEffects: "Nausea, allergic reactions",
    precautions: "Do not exceed maximum daily dose",
    warnings: ["Avoid alcohol", "Not for children under 12 without advice"],
    verifiedInfo: "Source: WHO Model List of Essential Medicines",
    disclaimer: "This information is for educational purposes only. Please consult a doctor."
  },
  {
    id: "med2",
    name: "Amoxicillin 250mg",
    category: "Antibiotic",
    uses: "Treats bacterial infections",
    dosage: "1 capsule every 8 hours",
    sideEffects: "Diarrhea, skin rash",
    precautions: "Complete the full course as prescribed",
    warnings: ["Do not skip doses", "May decrease effectiveness of birth control pills"],
    verifiedInfo: "Source: FDA Database",
    disclaimer: "This information is for educational purposes only. Please consult a doctor."
  },
  {
    id: "med3",
    name: "Cetirizine 10mg",
    category: "Antihistamine",
    uses: "Relieves allergy symptoms",
    dosage: "1 tablet daily",
    sideEffects: "Drowsiness, dry mouth",
    precautions: "May cause drowsiness",
    warnings: ["Avoid alcohol", "Do not drive if drowsy"],
    verifiedInfo: "Source: Trusted API",
    disclaimer: "This information is for educational purposes only. Please consult a doctor."
  }
];

export const customerLocation = {
  latitude: 19.0748,
  longitude: 72.8856,
  address: "Mumbai Central, Mumbai"
};

export const pharmacies = [
  {
    id: "p1",
    name: "MedPlus Pharmacy",
    address: "123 Main St, Mumbai Central",
    latitude: 19.0760,
    longitude: 72.8777,
    distance: "0.5 km",
    rating: 4.5,
    tags: ["Nearest", "Top Rated"]
  },
  {
    id: "p2",
    name: "Apollo Pharmacy",
    address: "456 Oak Avenue, Worli",
    latitude: 19.0800,
    longitude: 72.8800,
    distance: "1.2 km",
    rating: 4.2,
    tags: ["Best Stock"]
  },
  {
    id: "p3",
    name: "Local Medical Store",
    address: "789 Pine Road, Bandra",
    latitude: 19.0825,
    longitude: 72.8700,
    distance: "2.0 km",
    rating: 3.9,
    tags: []
  }
];

export const stock = [
  { pharmacyId: "p1", medicineId: "med1", quantity: 50, status: "Available" },
  { pharmacyId: "p1", medicineId: "med2", quantity: 5, status: "Limited" },
  { pharmacyId: "p1", medicineId: "med3", quantity: 0, status: "Out of Stock" },
  { pharmacyId: "p2", medicineId: "med1", quantity: 20, status: "Available" },
  { pharmacyId: "p2", medicineId: "med2", quantity: 0, status: "Out of Stock" }
];

export const savedMedicines = [
  { id: "sm1", ...medicines[0], savedDate: "2023-10-25" },
  { id: "sm2", ...medicines[2], savedDate: "2023-10-26" }
];

export const searchHistory = [
  { term: "Paracetamol", date: "2023-10-27T10:30:00Z" },
  { term: "Cough syrup", date: "2023-10-26T15:45:00Z" }
];
