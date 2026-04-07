import express from "express";
import operativeRoutes from "./routes/operative.routes";
import missionRoutes from "./routes/mission.routes";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Operation Secure Node backend is running."
  });
});

app.use("/api/operatives", operativeRoutes);
app.use("/api/missions", missionRoutes);

export default app;