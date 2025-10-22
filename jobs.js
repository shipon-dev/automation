import cron from "node-cron";
import fetch from "node-fetch";

let task = null;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function startCron() {
  if (task) {
    console.log("Cron already running.");
    return;
  }

  task = cron.schedule("*/15 * * * *", async () => {
    console.log(
      `[${new Date().toISOString()}] Starting sequential API calls...`
    );

    const paths = [
      "amarstock-all-market",
      "bd-category",
      "dsebd-index",
      "tv-all",
      "tv-mover",
      "tv-index",
      "tv-sectors",
    ];

    for (const path of paths) {
      let url = "";
      let options = { method: "POST" };

      // ✅ Dynamic URL & headers
      if (path === "tv-mover") {
        url = `https://heart.dutyai.app/scrape/preset-tv`;
        options.headers = {
          "Content-Type": "application/json",
        };
      } else if (path === "tv-index") {
        url = `https://heart.dutyai.app/scrape/index-tv`;
        options.headers = {
          "Content-Type": "application/json",
        };
      } else if (path === "tv-sectors") {
        url = `https://heart.dutyai.app/scrape/sectors-tv`;
        options.headers = {
          "Content-Type": "application/json",
        };
      } else if (path === "tv-all") {
        url =
          "http://yco0gosoo0s4k4wcg4cwgssw.95.111.237.82.sslip.io/update/all-stock-tv";
        options.headers = {
          "Content-Type": "application/json",
        };
      } else {
        url = `http://yco0gosoo0s4k4wcg4cwgssw.95.111.237.82.sslip.io/update/${path}`;
        // no custom headers
      }

      try {
        const res = await fetch(url, options);
        const data = await res.json();
        console.log(`✅ [${path}] Success:`, data);
      } catch (err) {
        console.error(`❌ [${path}] Error:`, err.message);
      }

      await delay(1000); // ⏱ 1s delay between requests
    }

    console.log("🔁 All API calls completed.");
  });

  task.start();
  console.log("✅ Cron job started for all paths with delay");
}

function stopCron() {
  if (task) {
    task.stop();
    task = null;
    console.log("🛑 Cron job stopped");
  } else {
    console.log("⚠️ No running cron job to stop");
  }
}

export { startCron, stopCron };
