// src/data/sampleData.js

export let medicines = [
  {
    id: 'med001',
    name: 'Paracetamol 500mg',
    brand: 'Crocin',
    category: 'Fever',

    price: 28,
    originalPrice: 35,
    discount: '20% OFF',

    description:
      'Widely used for fever and mild pain relief.',

    available: true,
    stock: 200,

    pharmacyId: 'pha001',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },

  {
    id: 'med002',
    name: 'Dolo 650',
    brand: 'Micro Labs',
    category: 'Fever',

    price: 34,
    originalPrice: 42,
    discount: '19% OFF',

    description:
      'Provides effective fever relief.',

    available: true,
    stock: 150,

    pharmacyId: 'pha001',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },

  {
    id: 'med003',
    name: 'Cetirizine 10mg',
    brand: 'Allegra',
    category: 'Cold',

    price: 45,
    originalPrice: 55,
    discount: '18% OFF',

    description:
      'Used for allergy symptoms.',

    available: true,
    stock: 80,

    pharmacyId: 'pha002',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },

  {
    id: 'med004',
    name: 'Metformin 500mg',
    brand: 'Glyciphage',
    category: 'Diabetes',

    price: 120,
    originalPrice: 150,
    discount: '20% OFF',

    description:
      'Controls blood sugar levels.',

    available: true,
    stock: 60,

    pharmacyId: 'pha001',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },

  {
    id: 'med005',
    name: 'Vitamin C 500mg',
    brand: 'Limcee',
    category: 'First Aid',

    price: 89,
    originalPrice: 110,
    discount: '19% OFF',

    description:
      'Boosts immunity.',

    available: true,
    stock: 300,

    pharmacyId: 'pha003',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },

  {
    id: 'med006',
    name: 'Amlodipine 5mg',
    brand: 'Amlip',
    category: 'BP',

    price: 95,
    originalPrice: 120,
    discount: '21% OFF',

    description:
      'Used to treat high blood pressure.',

    available: false,
    stock: 0,

    pharmacyId: 'pha002',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },

  {
    id: 'med007',
    name: 'Azithromycin 500mg',
    brand: 'Zithromax',
    category: 'Cold',

    price: 185,
    originalPrice: 220,
    discount: '16% OFF',

    description:
      'Antibiotic medicine.',

    available: true,
    stock: 20,

    pharmacyId: 'pha001',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },

  {
    id: 'med008',
    name: 'Betadine Solution',
    brand: 'Betadine',
    category: 'First Aid',

    price: 65,
    originalPrice: 80,
    discount: '19% OFF',

    description:
      'Antiseptic solution.',

    available: true,
    stock: 100,

    pharmacyId: 'pha003',

    imageUrl:
      'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
  },
];

// CATEGORIES

export const CATEGORIES = [
  {
    id: 'cat1',
    label: 'All',
  },

  {
    id: 'cat2',
    label: 'Fever',
  },

  {
    id: 'cat3',
    label: 'Cold',
  },

  {
    id: 'cat4',
    label: 'Diabetes',
  },

  {
    id: 'cat5',
    label: 'First Aid',
  },

  {
    id: 'cat6',
    label: 'BP',
  },
];

// ADD MEDICINE

export const addMedicine = (
  medicine
) => {
  medicines.unshift({
    ...medicine,

    id:
      'med' +
      Date.now(),

    stock:
      Number(
        medicine.stock
      ) || 100,

    available:
      Number(
        medicine.stock
      ) > 0,
  });
};

// UPDATE STOCK

export const updateMedicineStock =
  (
    medicineId,
    newStock
  ) => {
    medicines =
      medicines.map(
        (item) => {
          if (
            item.id ===
            medicineId
          ) {
            return {
              ...item,

              stock:
                newStock,

              available:
                newStock > 0,
            };
          }

          return item;
        }
      );
  };

// REDUCE STOCK

export const reduceMedicineStock =
  (
    medicineId,
    quantity
  ) => {
    medicines =
      medicines.map(
        (item) => {
          if (
            item.id ===
            medicineId
          ) {
            const updatedStock =
              item.stock -
              quantity;

            return {
              ...item,

              stock:
                updatedStock,

              available:
                updatedStock > 0,
            };
          }

          return item;
        }
      );
  };
