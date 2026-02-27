const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function seedData() {
  // ============================================================
  // 1. Buat collection users
  // ============================================================
  const userRef = await db.collection("users").add({
    email: "raka@gmail.com",
    password: "hashed_password", // ganti dengan hash di production
    createdAt: admin.firestore.Timestamp.fromDate(new Date("2025-01-05T08:00:00Z")),
  });
  const userId = userRef.id;
  console.log(`✅ users berhasil dibuat → userId: ${userId}`);

  // ============================================================
  // 2. Buat collection profil → ID dokumen = userId
  // ============================================================
  await db.collection("profil").doc(userId).set({
    userId: userId,
    nama: "Raka Pratama",
    target: "Beli Sepatu Nike Air Max",
    targetNominal: 2500000,
    pin: "1234",
    totalSaldo: 1350000,
    createdAt: admin.firestore.Timestamp.fromDate(new Date("2025-01-05T08:00:00Z")),
  });
  console.log("✅ profil berhasil dibuat");

  // ============================================================
  // 3. Buat collection transactions → relasi ke userId
  // ============================================================
  const transactions = [
    { tipe: "masuk",  nominal: 500000, createdAt: new Date("2025-01-06T09:00:00Z") },
    { tipe: "masuk",  nominal: 300000, createdAt: new Date("2025-01-10T14:30:00Z") },
    { tipe: "masuk",  nominal: 750000, createdAt: new Date("2025-01-15T11:00:00Z") },
    { tipe: "keluar", nominal: 200000, createdAt: new Date("2025-01-20T16:00:00Z") },
    { tipe: "masuk",  nominal: 200000, createdAt: new Date("2025-02-01T10:00:00Z") },
    { tipe: "keluar", nominal: 200000, createdAt: new Date("2025-02-10T13:00:00Z") },
  ];

  for (const tx of transactions) {
    await db.collection("transactions").add({
      userId: userId,
      tipe: tx.tipe,
      nominal: tx.nominal,
      createdAt: admin.firestore.Timestamp.fromDate(tx.createdAt),
    });
    console.log(`✅ transaksi ${tx.tipe} Rp${tx.nominal.toLocaleString()} berhasil dibuat`);
  }

  console.log("\n🎉 Semua data berhasil dimasukkan ke Firestore!");
}

seedData();