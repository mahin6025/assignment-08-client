import { authClient } from "./auth-client";

export const getTokenFromClient = async () => {
  try {
    // ✅ FIX: Destructure 'error' as well as 'data'
    const { data, error } = await authClient.token();

    // If Better Auth returns an error (like a 401), log it and return null
    if (error) {
      console.error("Better Auth Token Error:", error);
      return null;
    }

    // Safely return the token
    return data?.token || null;
    
  } catch (err) {
    // Catch any network or unexpected errors
    console.error("Unexpected error fetching token:", err);
    return null;
  }
};