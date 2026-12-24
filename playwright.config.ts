import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 4173);
const address = `http://127.0.0.1:${port}`;

// The tests open the finished page in a real browser, on a computer and on a
// small phone. The browser has a pretend camera
// and allows it.
const chrome = {
  ...devices["Desktop Chrome"],
  launchOptions: {
    args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
  },
};

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  timeout: 60_000,
  use: { baseURL: address },
  projects: [
    { name: "computer", use: chrome },
    {
      name: "phone",
      use: { ...chrome, viewport: { width: 360, height: 740 }, hasTouch: true },
    },
  ],
  webServer: {
    command: `npm run build && npm run start -- -H 127.0.0.1 -p ${port}`,
    url: address,
    timeout: 180_000,
  },
});
