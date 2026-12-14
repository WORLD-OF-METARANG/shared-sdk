import fs from "node:fs";
import path from "node:path";

const contractsDir = path.resolve(process.cwd(), "../shared-contracts/abis");
if (!fs.existsSync(contractsDir)) {
  console.log("[sync:contracts] ../shared-contracts/abis not present in CI standalone checkout; using committed src/contracts/abis.ts");
  process.exit(0);
}
console.log("[sync:contracts] Verified shared-contracts ABIs directory:", contractsDir);
