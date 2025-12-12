export const validateEmail = (email: string): boolean => {
  const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return regex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const regex = /^\+?[1-9]\d{1,14}$/;
  return regex.test(phone);
};

export const validatePassword = (password: string): boolean => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;
  return regex.test(password);
};

export const validateDate = (date: string): boolean => {
  const regex = /^\d{4}-\d{2}-\d{2}$/; // Matches YYYY-MM-DD
  return regex.test(date);
};

export const validateDateRange = (
  startDate: string,
  endDate: string
): boolean => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  return start < end;
};

export const validateVehicleType = (type: string): boolean => {
  const allowedTypes = ["car", "bike", "van", "SUV"];
  return allowedTypes.includes(type);
};

export const validateAvailabilityStatus = (status: string): boolean => {
  const allowedStatuses = ["available", "booked"];
  return allowedStatuses.includes(status);
};

export const validateRegistrationNumber = (
  registrationNumber: string
): boolean => {
  const regex = /^[A-Z0-9]{2,10}$/;
  return regex.test(registrationNumber);
};
