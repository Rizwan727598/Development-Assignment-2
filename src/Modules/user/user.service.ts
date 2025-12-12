import { pool } from "../../Config/db";
import bcrypt from "bcryptjs";

const validateRole = (role: string): boolean => {
  return role === "admin" || role === "customer";
};

const validatePhone = (phone: string): boolean => {
  const regex = /^\+?[1-9]\d{1,14}$/;
  return regex.test(phone);
};

const createUser = async (payload: {
  name: string;
  role: string;
  email: string;
  password: string;
  phone: string;
}) => {
  const { name, role, email, password, phone } = payload;

  if (!validateRole(role)) {
    throw new Error("Invalid role. Must be 'admin' or 'customer'");
  }

  if (!validatePhone(phone)) {
    throw new Error("Invalid phone number format");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users(name, role, email, password, phone) VALUES($1, $2, $3, $4, $5) RETURNING *`,
    [name, role, email, hashedPassword, phone]
  );

  return result.rows[0];
};

const getUser = async () => {
  const result = await pool.query("SELECT * FROM users");
  return result;
};

const getSingleUser = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return result;
};

const updateUser = async (
  name: string,
  email: string,
  phone: string,
  role: string,
  id: string
) => {
  // Validate role and phone
  if (!validateRole(role)) {
    throw new Error("Invalid role. Must be 'admin' or 'customer'");
  }

  if (phone && !validatePhone(phone)) {
    throw new Error("Invalid phone number format");
  }

  const result = await pool.query(
    `UPDATE users SET name=$1, email=$2, phone=$3, role=$4 WHERE id=$5 RETURNING *`,
    [name, email, phone, role, id]
  );

  return result.rows[0];
};

const checkUserActiveBookings = async (userId: string) => {
  const result = await pool.query(
    "SELECT * FROM bookings WHERE customer_id = $1 AND status = 'active'",
    [userId]
  );
  return result.rows.length > 0;
};

const deleteUser = async (id: string) => {
  const hasActiveBookings = await checkUserActiveBookings(id);
  if (hasActiveBookings) {
    throw new Error(
      "User cannot be deleted because they have active bookings."
    );
  }

  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING *`,
    [id]
  );
  return result.rows[0];
};

export const userServices = {
  createUser,
  getUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
