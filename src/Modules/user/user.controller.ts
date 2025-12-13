import { Request, Response } from "express";
import { userServices } from "./user.service";
import { validateEmail } from "../common/validations";

export const validatePhone = (phone: string): boolean => {
  const regex = /^\+?[1-9]\d{1,14}$/;
  return regex.test(phone);
};

const validateRole = (role: string): boolean => {
  return role === "admin" || role === "customer";
};

const createUser = async (req: Request, res: Response) => {
  const { name, role, email, password, phone } = req.body;

  if (!validatePhone(phone)) {
    return res.status(400).json({
      success: false,
      message: "Invalid phone number format",
    });
  }

  if (!validateRole(role)) {
    return res.status(400).json({
      success: false,
      message: "Invalid role. Must be 'admin' or 'customer'",
    });
  }

  try {
    const result = await userServices.createUser({
      name,
      role,
      email,
      password,
      phone,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while creating the user",
    });
  }
};

// Get all users
const getUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getUser();

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while fetching users",
    });
  }
};

// Get a single user by ID
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getSingleUser(req.params.id!);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while fetching the user",
    });
  }
};

// Update user details
const updateUser = async (req: Request, res: Response) => {
  const { name, email, phone, role } = req.body;
  const { id } = req.params;

  if (phone && !validatePhone(phone)) {
    return res.status(400).json({
      success: false,
      message: "Invalid phone number format",
    });
  }

  if (role && !validateRole(role)) {
    return res.status(400).json({
      success: false,
      message: "Invalid role. Must be 'admin' or 'customer'",
    });
  }

  try {
    const result = await userServices.updateUser(
      name,
      email,
      phone,
      role,
      id as string
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: result,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while updating the user",
    });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await userServices.deleteUser(id as string);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while deleting the user",
    });
  }
};

export const userControllers = {
  createUser,
  getUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
