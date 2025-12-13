import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

interface Config {
  connection_str: string;
  port: string;
  jwtSecret: string;
}

if (
  !process.env.CONNECTION_STR ||
  !process.env.PORT ||
  !process.env.JWT_SECRET
) {
  throw new Error("Missing required environment variables");
}

const config: Config = {
  connection_str: process.env.CONNECTION_STR as string,
  port: process.env.PORT as string,
  jwtSecret: process.env.JWT_SECRET as string,
};

export default config;
