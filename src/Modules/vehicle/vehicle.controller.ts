import { Request, Response } from "express";
import { vehicleServices } from "./vehicle.service";

// Create a vehicle
const createVehicle = async (req: Request, res: Response) => {
  const { vehicle_name, type, registration_number, daily_rent_price } =
    req.body;

  try {
    const vehicle = await vehicleServices.createVehicle({
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
    });
    res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: vehicle,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while creating the vehicle",
    });
  }
};

// Get all vehicles
const getVehicles = async (req: Request, res: Response) => {
  try {
    const vehicles = await vehicleServices.getVehicles();
    res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
      data: vehicles,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while retrieving the vehicles",
    });
  }
};

// Get a single vehicle by ID
const getSingleVehicle = async (req: Request, res: Response) => {
  const { vehicleId } = req.params;

  try {
    const vehicle = await vehicleServices.getSingleVehicle(parseInt(vehicleId));
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Vehicle retrieved successfully",
      data: vehicle,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while retrieving the vehicle",
    });
  }
};

// Update vehicle details
const updateVehicle = async (req: Request, res: Response) => {
  const { vehicleId } = req.params;
  const { vehicle_name, type, daily_rent_price, availability_status } =
    req.body;

  try {
    const updatedVehicle = await vehicleServices.updateVehicle(
      parseInt(vehicleId),
      {
        vehicle_name,
        type,
        daily_rent_price,
        availability_status,
      }
    );
    res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      data: updatedVehicle,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while updating the vehicle",
    });
  }
};

const deleteVehicle = async (req: Request, res: Response) => {
  const { vehicleId } = req.params;

  try {
    const result = await vehicleServices.deleteVehicle(parseInt(vehicleId));

    res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully",
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "An error occurred while deleting the vehicle",
    });
  }
};

export const vehicleControllers = {
  createVehicle,
  getVehicles,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle,
};
