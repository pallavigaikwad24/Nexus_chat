/**
 * Checks whether the user is authenticated by verifying
 * if a JWT token exists in the browser's localStorage.
 *
 * Note: This function runs only on the client side.
 * It will always return false during server-side rendering (SSR).
 *
 * @returns {boolean} True if a token exists in localStorage, otherwise false.
 */

export const isAuthenticated = (): boolean => {
  if (typeof window === "undefined") return false; // Ensure code runs only on client side
  const token = localStorage.getItem("token");
  return !!token; // Returns true if token exists, false otherwise
};
