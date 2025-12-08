// src/Modules/todo/todo.service.ts

import { pool } from "../../../Config/db";
const createTodo = async (payload: { user_id: number; title: string }) => {
  const { user_id, title } = payload; // Destructure the payload to extract user_id and title

  const result = await pool.query(
    `INSERT INTO todos(user_id, title) VALUES($1, $2) RETURNING *`,
    [user_id, title]
  );
  return result.rows[0]; // Return the created todo
};

const getTodos = async () => {
  const result = await pool.query(`SELECT * FROM todos`);
  return result.rows; // Return all todos
};

const deleteTodo = async (id: string) => {
  const result = await pool.query("DELETE FROM todos WHERE id=$1 RETURNING *", [
    id,
  ]);
  return result.rows[0]; // Return the deleted todo
};

export const todoServices = {
  createTodo,
  getTodos,
  deleteTodo,
};
