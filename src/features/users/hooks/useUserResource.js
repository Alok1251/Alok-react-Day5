import { fetchUsers } from "../api/userApi";

/**
 * Global variable to cache the users promise.
 * In a real-world enterprise app, this might be managed by a state management library
 * like TanStack Query or Redux Toolkit.
 */
let usersPromise;

/**
 * Initializes and returns the user resource for React Suspense.
 * @returns {Object} An object with a read() method compatible with Suspense.
 */
export function getUserResource() {
  if (!usersPromise) {
    usersPromise = fetchUsers();
  }

  return wrapPromise(usersPromise);
}

/**
 * Wraps a promise to make it compatible with React Suspense.
 * @param {Promise} promise The promise to wrap.
 * @returns {Object} An object containing a read() method.
 */
function wrapPromise(promise) {
  let status = "pending";
  let result;

  const suspender = promise.then(
    (res) => {
      status = "success";
      result = res;
    },
    (err) => {
      status = "error";
      result = err;
    }
  );

  return {
    /**
     * Reads the current state of the promise.
     * Throws the promise if pending (to trigger Suspense).
     * Throws the error if failed.
     * Returns the result if successful.
     */
    read() {
      if (status === "pending") {
        throw suspender;
      } else if (status === "error") {
        throw result;
      } else if (status === "success") {
        return result;
      }
    },
  };
}