import * as dotenv from "dotenv";
import path from "path";
import { existsSync } from "fs";

const envPath = path.resolve(__dirname, "../../.env");
if (existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

function readValue(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing env variable ${name}`);
  }
  return value;
}


export const env = {
    isCI: Boolean(readValue("CI")),
  baseUrl: readValue("WEB_URL"),
  apiURL: readValue("API_URL"),
  
};