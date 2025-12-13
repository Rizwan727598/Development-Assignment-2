"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleControllers = void 0;
const vehicle_service_1 = require("./vehicle.service");
const createVehicle = async (req, res) => {
    const { vehicle_name, type, registration_number, daily_rent_price } = req.body;
    try {
        const vehicle = await vehicle_service_1.vehicleServices.createVehicle({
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
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while creating the vehicle",
        });
    }
};
// Get all vehicles
const getVehicles = async (req, res) => {
    try {
        const vehicles = await vehicle_service_1.vehicleServices.getVehicles();
        res.status(200).json({
            success: true,
            message: "Vehicles retrieved successfully",
            data: vehicles,
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while retrieving the vehicles",
        });
    }
};
const getSingleVehicle = async (req, res) => {
    const { vehicleId } = req.params;
    try {
        const vehicle = await vehicle_service_1.vehicleServices.getSingleVehicle(parseInt(vehicleId));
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
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while retrieving the vehicle",
        });
    }
};
const updateVehicle = async (req, res) => {
    const { vehicleId } = req.params;
    const { vehicle_name, type, daily_rent_price, availability_status } = req.body;
    try {
        const updatedVehicle = await vehicle_service_1.vehicleServices.updateVehicle(parseInt(vehicleId), {
            vehicle_name,
            type,
            daily_rent_price,
            availability_status,
        });
        res.status(200).json({
            success: true,
            message: "Vehicle updated successfully",
            data: updatedVehicle,
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while updating the vehicle",
        });
    }
};
const deleteVehicle = async (req, res) => {
    const { vehicleId } = req.params;
    try {
        const result = await vehicle_service_1.vehicleServices.deleteVehicle(parseInt(vehicleId));
        res.status(200).json({
            success: true,
            message: "Vehicle deleted successfully",
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || "An error occurred while deleting the vehicle",
        });
    }
};
exports.vehicleControllers = {
    createVehicle,
    getVehicles,
    getSingleVehicle,
    updateVehicle,
    deleteVehicle,
};
