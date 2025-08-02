// Text utilities
export const truncateText = (text, maxLength = 150) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + "...";
};

export const getInitials = (name) => {
  if (!name) return "";
  return name.charAt(0).toUpperCase();
};

// Date utilities
export const getCurrentYear = () => {
  return new Date().getFullYear();
};

// Array utilities
export const findItemById = (array, id) => {
  return array.find((item) => item.id === id);
};

export const getUserById = (users, userId) => {
  return users.find((user) => user.id === userId);
};

// UI utilities
export const sizeClasses = {
  small: "w-6 h-6",
  medium: "w-8 h-8",
  large: "w-12 h-12",
};

// Error handling utilities
export const createErrorMessage = (operation, error) => {
  return `Failed to ${operation}: ${error.message || error}`;
};
