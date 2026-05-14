/**
 * federated-router-adapter - Multi-tenant API gateway that load-balances across Xiaomi MiMo model variants with per-client quota enforcement.
 */
import { MiMoClient } from "./client";
import { Gateway } from "./gateway";
import { loadConfig } from "./config";

async function main(): Promise<void> {
    const config = loadConfig("config.yaml");
    const client = new MiMoClient({
        model: config.model,
        apiKey: config.apiKey,
    });

    const engine = new Gateway(client);
    const result = await engine.run({ topic: "MiMo capabilities" });

    console.log("Completed:", JSON.stringify(result, null, 2));
}

main().catch((err) => {
    console.error("fatal:", err);
    process.exit(1);
});
