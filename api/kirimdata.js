const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const serviceAccount = JSON.parse(process.env.FIREBASE_CONFIG);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

app.post("/api/kirimdata", async (req, res) => {
  try {
    console.log("Data diterima:", req.body);

    const { tipe, nominal, userId } = req.body;

    if (!tipe || nominal === undefined || !userId) {
      return res.status(400).json({
        success: false,
        message: "Field (tipe, nominal, userId) wajib diisi"
      });
    }

    await db.collection("transactions").add({
      tipe: tipe,
      nominal: Number(nominal),
      userId: userId,
      createdAt: new Date()
    });

    return res.status(200).json({
      success: true,
      message: "Transaksi berhasil disimpan"
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});