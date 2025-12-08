import bcrypt from "bcryptjs";
import { pool } from "../../../Config/db";
import jwt from "jsonwebtoken";
import { config } from "dotenv";
// Load environment variables from the .env file
config();

const loginUser = async (email: string, password: string) => {
  console.log({ email });
  const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email,
  ]);

  if (result.rows.length === 0) {
    return null; // No user found
  }

  const user = result.rows[0];

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return false; // Incorrect password
  }

  // Get the JWT_SECRET from environment variables
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not defined in environment variables.");
  }

  const token = jwt.sign(
    { name: user.name, email: user.email, role: user.role },
    jwtSecret, // Secret passed from environment variables
    {
      expiresIn: "7d",
    }
  );

  console.log({ token });

  return { token, user };
};

export const authServices = {
  loginUser,
};
