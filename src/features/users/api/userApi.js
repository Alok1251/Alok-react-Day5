/**
 * User API Service
 * Handles all network requests related to user data.
 */

const BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * Fetches the list of users from the external API.
 * @returns {Promise<Array>} A promise that resolves to an array of user objects.
 * @throws {Error} If the network request fails.
 */
export const fetchUsers = async () => {
  const response = await fetch(`${BASE_URL}/users`);

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.statusText}`);
  }

  return response.json();
};