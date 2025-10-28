// scripts/check-install.mjs
import { execSync } from "child_process";

function run(cmd) {
  try {
    return execSync(cmd, { stdio: "pipe" }).toString();
  } catch (err) {
    return err.stdout?.toString() || err.message;
  }
}

console.log("🔍 Checking dependencies for next-starter-kit...\n");

// 1️⃣ Check outdated packages
const outdated = run("npm outdated --json");
if (outdated && outdated !== "{}") {
  console.warn("⚠️  Some packages are outdated:\n");
  try {
    const parsed = JSON.parse(outdated);
    Object.entries(parsed).forEach(([pkg, info]) => {
      console.log(`  • ${pkg}: current ${info.current} → latest ${info.latest}`);
    });
  } catch {
    console.log(outdated);
  }
  console.log("\n💡 Run `npm update` to stay up-to-date.\n");
} else {
  console.log("✅ All packages are up-to-date.\n");
}

// 2️⃣ Check for known vulnerabilities
const audit = run("npm audit --omit=dev");
if (audit.includes("found 0 vulnerabilities")) {
  console.log("🛡️  No vulnerabilities found.\n");
} else {
  console.warn("⚠️  Security issues detected:\n");
  console.log(audit);
  console.log("\n💡 Review and fix vulnerabilities before release.\n");
}

// 3️⃣ Check for deprecated packages
const ls = run("npm ls --depth=2");
if (ls.includes("deprecated")) {
  console.warn("⚠️  Deprecated dependencies found:\n");
  const lines = ls.split("\n").filter((line) => line.includes("deprecated"));
  lines.forEach((l) => console.log("  " + l.trim()));
  console.log("\n💡 Consider updating or replacing deprecated packages.\n");
} else {
  console.log("✅ No deprecated dependencies detected.\n");
}

console.log("✨ Dependency check completed successfully!");
