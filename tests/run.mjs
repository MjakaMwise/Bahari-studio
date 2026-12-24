// Tests the page twice: without a contact, and with one for orders.
import { spawnSync } from "node:child_process";

for (const contact of ["", "0700 000 001, orders@example.com"]) {
  console.log(`\nNEXT_PUBLIC_CONTACT="${contact}"`);
  const { status } = spawnSync(
    ["npx playwright test", ...process.argv.slice(2)].join(" "),
    {
      shell: true,
      stdio: "inherit",
      env: { ...process.env, NEXT_PUBLIC_CONTACT: contact },
    }
  );
  if (status !== 0) process.exit(status ?? 1);
}
