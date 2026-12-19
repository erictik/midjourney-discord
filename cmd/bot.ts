import "dotenv/config";
import { MidjourneyBot } from "../src/index";

async function main() {
  const required = ["DAVINCI_TOKEN", "SERVER_ID", "CHANNEL_ID", "SALAI_TOKEN"];
  const missing = required.filter((key) => !process.env[key]?.trim());
  if (missing.length) {
    console.error("Missing environment variables: " + missing.join(", "));
    process.exitCode = 1;
    return;
  }

  const client = new MidjourneyBot({
    DavinciToken: <string>process.env.DAVINCI_TOKEN,
    ServerId: <string>process.env.SERVER_ID,
    ChannelId: <string>process.env.CHANNEL_ID,
    SalaiToken: <string>process.env.SALAI_TOKEN,
    Debug: true,
    Ws: true,
  });

  await client.start();
}

main().catch(console.error);
