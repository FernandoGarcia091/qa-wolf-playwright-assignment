// Import Playwright
const { chromium } = require("playwright");

// Main function
async function sortHackerNewsArticles() {

  // Launch browser and create page
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Hacker News newest page
  await page.goto("https://news.ycombinator.com/newest");

  // Store timestamps from articles
  const allTimestamps = [];

  // Collect timestamps until we have at least 100
  while (allTimestamps.length < 100) {

    // Find all timestamp elements on the page
    const timestamps = await page.locator("span.age").all();

    // Extract timestamp values
    for (const element of timestamps) {
      const time = await element.getAttribute("title");
      allTimestamps.push(time);
    }

    console.log("Collected so far:", allTimestamps.length);

    // Go to next page if we still need more articles
    if (allTimestamps.length < 100) {
      await page.locator("a.morelink").click();
    }
  }

  // Keep only the first 100 timestamps
  const first100 = allTimestamps.slice(0, 100);

  console.log("Total timestamps stored:", first100.length);

  // Check that articles are sorted newest → oldest
  let sorted = true;

  for (let i = 0; i < first100.length - 1; i++) {
    const current = Number(first100[i].split(" ")[1]);
    const next = Number(first100[i + 1].split(" ")[1]);

    if (current < next) {
      sorted = false;
      console.log("Articles out of order at", i, "and", i + 1);
      break;
    }
  }

  // Print final result
  if (sorted) {
    console.log("The first 100 articles are sorted correctly.");
  } else {
    console.log("The first 100 articles are NOT sorted correctly.");
  }

  // Close browser
  await browser.close();
}

// Run the script
(async () => {
  await sortHackerNewsArticles();
})();