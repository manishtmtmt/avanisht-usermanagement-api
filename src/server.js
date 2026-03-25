const express = require("express");
const { openDB } = require("./config/db");
const userRouter = require("./routes/userRoutes");
const app = express();

app.use(express.json());
app.use("/api/v1", userRouter);

const PORT = Number(process.env.PORT) || 3000;
const initializeDBandServer = async () => {
  try {
    const db = await openDB();
    app.listen(PORT, () => {
      console.log(`Server Running At http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("DB error:", error);
    process.exit(1);
  }
};
initializeDBandServer(); 
