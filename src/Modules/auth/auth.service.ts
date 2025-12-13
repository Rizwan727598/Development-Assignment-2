import bcrypt from "bcryptjs";
// import { pool } from "../../../Config/db";
import jwt from "jsonwebtoken";
import { config } from "dotenv";
import { pool } from "../../Config/db";

config();

const signupUser = async (
  name: string,
  email: string,
  password: string,
  phone: string,
  role: string
) => {
  const existingUser = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  if (existingUser.rows.length > 0) {
    throw new Error("Email already in use.");
  }

  const phoneRegex = /^[0-9]{10,15}$/;
  if (!phoneRegex.test(phone)) {
    throw new Error("Invalid phone number format.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const validRoles = ["admin", "customer"];
  if (!validRoles.includes(role)) {
    throw new Error("Invalid role. Allowed roles are: 'admin', 'customer'.");
  }

  const result = await pool.query(
    `INSERT INTO users (name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [name, email, hashedPassword, phone, role]
  );

  return result.rows[0];
};

const signinUser = async (email: string, password: string) => {
  const userResult = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);

  if (userResult.rows.length === 0) {
    throw new Error("User not found");
  }

  const user = userResult.rows[0];

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid password");
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new Error("JWT secret is not defined in environment variables.");
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    jwtSecret,
    { expiresIn: "30d" }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const authServices = {
  signupUser,
  signinUser,
};
