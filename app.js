import express from "express";
import { startCron, stopCron } from "./jobs.js";

const app = express();
app.use(express.json());

export const PORT = 8932;

app.post("/start", (req, res) => {
  startCron();
  res.json({ success: true, message: `Started cron jobs'` });
});

app.post("/stop", (req, res) => {
  stopCron();
  res.json({ success: true, message: "Stopped cron jobs" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
