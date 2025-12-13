import { pool } from "../../Config/db";

const createBooking = async (payload: {
  customer_id: number;
  vehicle_id: number;
  rent_start_date: string;
  rent_end_date: string;
}) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  const vehicleResult = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1 AND availability_status = 'available'`,
    [vehicle_id]
  );

  if (vehicleResult.rows.length === 0) {
    throw new Error("Vehicle is not available for the selected dates.");
  }

  const vehicle = vehicleResult.rows[0];
  const daily_rent_price = vehicle.daily_rent_price;

  const startDate = new Date(rent_start_date);
  const endDate = new Date(rent_end_date);
  const timeDifference = endDate.getTime() - startDate.getTime();
  const number_of_days = timeDifference / (1000 * 3600 * 24);

  if (number_of_days <= 0) {
    throw new Error("Rent end date must be after rent start date.");
  }

  const calculated_total_price = daily_rent_price * number_of_days;

  const result = await pool.query(
    `INSERT INTO bookings (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status) 
     VALUES ($1, $2, $3, $4, $5, 'active') RETURNING *`,
    [
      customer_id,
      vehicle_id,
      rent_start_date,
      rent_end_date,
      calculated_total_price,
    ]
  );

  await pool.query(
    `UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`,
    [vehicle_id]
  );

  return result.rows[0];
};

// Get bookings based on user role and user ID
const getBookings = async (userRole: string, userId: number) => {
  if (userRole === "admin") {
    const result = await pool.query("SELECT * FROM bookings");
    return result.rows;
  } else {
    const result = await pool.query(
      "SELECT * FROM bookings WHERE customer_id = $1",
      [userId]
    );
    return result.rows;
  }
};

const cancelBooking = async (bookingId: number, userId: number) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query("SELECT * FROM bookings WHERE id = $1", [
      bookingId,
    ]);

    if (result.rows.length === 0) {
      throw new Error("Booking not found.");
    }

    const booking = result.rows[0];

    if (booking.customer_id !== userId) {
      throw new Error("You can only cancel your own bookings.");
    }

    const canceledBooking = await client.query(
      "UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *",
      [bookingId]
    );

    await client.query(
      "UPDATE vehicles SET availability_status = 'available' WHERE id = $1",
      [booking.vehicle_id]
    );

    await client.query("COMMIT");

    return canceledBooking.rows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};

const returnBooking = async (bookingId: number) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query("SELECT * FROM bookings WHERE id = $1", [
      bookingId,
    ]);

    if (result.rows.length === 0) {
      throw new Error("Booking not found.");
    }

    const booking = result.rows[0];

    if (booking.status === "returned") {
      throw new Error("Booking is already returned.");
    }

    const updatedBooking = await client.query(
      `UPDATE bookings SET status = 'returned' WHERE id = $1 RETURNING *`,
      [bookingId]
    );

    await client.query(
      `UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,
      [booking.vehicle_id]
    );

    await client.query("COMMIT");

    return updatedBooking.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// Auto return expired bookings
const autoReturnBookings = async () => {
  const currentDate = new Date().toISOString();

  const result = await pool.query(
    `SELECT * FROM bookings WHERE rent_end_date <= $1 AND status = 'active'`,
    [currentDate]
  );

  for (const booking of result.rows) {
    await returnBooking(booking.id);
  }
};

export const bookingServices = {
  createBooking,
  getBookings,
  cancelBooking,
  returnBooking,
  autoReturnBookings,
};
