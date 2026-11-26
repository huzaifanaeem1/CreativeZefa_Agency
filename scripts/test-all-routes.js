process.env.NODE_ENV = "production";
const http = require("http");
const { spawn } = require("child_process");

const routes = [
  // Main pages (8)
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/contact",
  "/request-a-quote",
  "/our-process",
  "/faq",

  // Founder page (1)
  "/founder/huzaifa-naeem",

  // Service pages (17)
  "/services/graphic-design",
  "/services/logo-design",
  "/services/vector-artwork",
  "/services/raster-to-vector",
  "/services/print-ready-artwork",
  "/services/dtf-printing",
  "/services/screen-printing",
  "/services/embroidery-digitizing",
  "/services/embroidery-patches",
  "/services/web-development",
  "/services/shopify-development",
  "/services/wordpress-development",
  "/services/ai-cinematic-videos",
  "/services/animation-motion-graphics",
  "/services/social-media-management",
  "/services/apparel-graphic-design",
  "/services/gang-sheet-design",

  // Legal pages (3)
  "/privacy-policy",
  "/terms-and-conditions",
  "/refund-policy",

  // Technical files (3)
  "/sitemap.xml",
  "/robots.txt",
  "/manifest.webmanifest",
];

const PORT = 3007;

function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const req = http.get(
      {
        host: "localhost",
        port: PORT,
        path: path,
        timeout: 5000,
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: data,
          });
        });
      }
    );
    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy();
      reject(new Error("Timeout"));
    });
  });
}

async function waitForServer(retries = 60) {
  for (let i = 0; i < retries; i++) {
    try {
      await makeRequest("/");
      return true;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  return false;
}

async function run() {
  console.log(`Starting next start on port ${PORT}...`);
  const server = spawn("node", ["./node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
    env: { ...process.env, NODE_ENV: "production" },
  });

  server.stdout.on("data", (d) => process.stdout.write(d.toString()));
  server.stderr.on("data", (d) => process.stderr.write(d.toString()));

  const ready = await waitForServer();
  if (!ready) {
    console.error("Server failed to start in time.");
    server.kill();
    process.exit(1);
  }

  console.log("\n=========================================");
  console.log("RUNNING COMPREHENSIVE ROUTE TESTS");
  console.log("=========================================\n");

  let passed = 0;
  let failed = 0;
  const results = [];

  for (const route of routes) {
    try {
      const res = await makeRequest(route);
      const isXmlOrTxt = route.endsWith(".xml") || route.endsWith(".txt");
      
      let titleMatch = res.body.match(/<title>([^<]*)<\/title>/i);
      let h1Match = res.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      let canonicalMatch = res.body.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
      let hasJsonLd = res.body.includes('type="application/ld+json"');

      const title = titleMatch ? titleMatch[1].replace(/&amp;/g, "&") : "N/A";
      const h1Clean = h1Match ? h1Match[1].replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim() : "N/A";
      const canonical = canonicalMatch ? canonicalMatch[1] : "N/A";

      const is200 = res.statusCode === 200;
      const statusOk = is200;

      if (statusOk) {
        passed++;
        results.push({
          route,
          status: res.statusCode,
          title,
          h1: h1Clean,
          canonical,
          jsonLd: hasJsonLd,
          ok: true,
        });
        console.log(`✓ [200 OK] ${route} -> Title: "${title.slice(0, 45)}..." | H1: "${h1Clean.slice(0, 30)}..."`);
      } else {
        failed++;
        results.push({
          route,
          status: res.statusCode,
          ok: false,
        });
        console.error(`✗ [FAIL ${res.statusCode}] ${route} -> BODY: ${res.body.slice(0, 500)}`);
      }
    } catch (err) {
      failed++;
      console.error(`✗ [ERROR] ${route}: ${err.message}`);
    }
  }

  // Test 404 behavior
  try {
    const res404 = await makeRequest("/non-existent-page-slug-qa-check");
    if (res404.statusCode === 404 && res404.body.includes("404")) {
      passed++;
      console.log(`✓ [404 PASS] /non-existent-page-slug-qa-check -> Correct 404 status and custom Not Found page rendered.`);
    } else {
      failed++;
      console.error(`✗ [404 FAIL] Unexpected status: ${res404.statusCode}`);
    }
  } catch (err) {
    failed++;
    console.error(`✗ [404 ERROR]: ${err.message}`);
  }

  console.log("\n=========================================");
  console.log(`TEST SUMMARY: ${passed} Passed, ${failed} Failed`);
  console.log("=========================================\n");

  server.kill("SIGTERM");
  // Give process time to die
  setTimeout(() => {
    process.exit(failed === 0 ? 0 : 1);
  }, 1000);
}

run();
