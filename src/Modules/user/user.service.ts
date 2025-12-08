import { pool } from "../../Config/db";
import bcrypt from "bcryptjs";

const createUser = async (payload: {
  name: string;
  role: string;
  email: string;
  password: string;
}) => {
  const { name, role, email, password } = payload;
  const hashedPassword = await bcrypt.hash(password as string, 10);

  const result = await pool.query(
    `INSERT INTO users(name, role, email, password) VALUES($1, $2, $3, $4) RETURNING *`,
    [name, role, email, hashedPassword]
  );

  return result.rows[0];
};

const getUser = async () => {
  const result = await pool.query("SELECT * FROM users");
  return result; // Ensure the result is returned
};

const getSingleUser = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);

  return result; // Return the result
};

const updateUser = async (name: string, email: string, id: string) => {
  const result = await pool.query(
    `UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *`,
    [name, email, id]
  );
  return result.rows[0]; // Return the first row (updated user)
};

const deleteUser = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING *`,
    [id]
  );
  return result.rows[0]; // Return the deleted user if found
};

export const userServices = {
  createUser,
  getUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
