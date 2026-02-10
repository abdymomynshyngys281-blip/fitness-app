const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path"); // 👈 ДОБАВИЛИ
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/* =========================
   STATIC FRONTEND (ВАЖНО)
   ========================= */
app.use(express.static(path.join(__dirname, "public"))); // 👈 теперь фронтенд работает

/* =========================
   API ROUTES
   ========================= */
app.get("/api", (req, res) => {
  res.send("🏋️ Fitness API is running...");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/memberships", require("./routes/membershipRoutes"));
app.use("/api/trainers", require("./routes/trainerRoutes"));
app.use("/api/classes", require("./routes/classRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

app.use(require("./middleware/errorHandler"));

/* =========================
   FALLBACK → index.html
   Чтобы при обновлении страницы фронта не было 404
   ========================= */
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
