import { chromium } from "playwright-core";

/** Uses the Chrome or Edge already on this computer, so nothing extra is downloaded. */
export async function openBrowser(prefer = process.env.BROWSER_CHANNEL) {
  for (const channel of prefer ? [prefer] : ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Not installed: try the next one.
    }
  }
  throw new Error("Google Chrome or Microsoft Edge is needed for this command.");
}
