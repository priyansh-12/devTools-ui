import { apiUrl, readErrorMessage } from "./client";

const fail = async (response) => {
  const error = new Error(await readErrorMessage(response));
  error.fromBackend = true;
  throw error;
};

/**
 * POST /users/create-user
 * Body: { userName, email, password, fullName }. The backend answers "SUCCESS" (text) on success.
 */
export const createUser = async ({ userName, email, password, fullName }) => {
  const response = await fetch(apiUrl("/users/create-user"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userName, email, password, fullName }),
  });
  if (!response.ok) await fail(response);
};

/**
 * POST /users/authenticate-user
 * Resolves to the signed-in user ({ id, username, email, fullName }).
 */
export const authenticateUser = async ({ email, password }) => {
  const response = await fetch(apiUrl("/users/authenticate-user"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) await fail(response);
  return response.json();
};
