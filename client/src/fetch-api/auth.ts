"use server";
import { API_URL } from "@/lib/secret";
import { apiError, apiSuccess } from "./api-response";
import { getAccessToken, getRefreshToken, setCookieHandler } from "./cookie-handler";

// <!-- SignUp -->
export const signup = async (body: any) => {
  try {
    const response = await fetch(
      `${API_URL}/auth/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(body)
      }
    );

    const result = await response.json();
    // console.log("Fetch error response:", result);
    if (!response.ok) {
      return apiError(
        result?.message || "An unexpected error occurred while creating account."
      );
    };

    return apiSuccess(result, result?.message);
  } catch (error: any) {
    // console.error("Unexpected error:", error?.message);
    return apiError(
      error?.message || "An unexpected error occurred while creating account."
    );
  }
};

// <!-- Verify Account by token -->
export const verifyToken = async (token: string) => {
  try {
    const response = await fetch(
      `${API_URL}/auth/verify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify({ token })
      }
    );

    const result = await response.json();
    // console.log("Fetch error response:", result);
    if (!response.ok) {
      return apiError(
        result?.message || "An unexpected error occurred while verifying account."
      );
    };

    return apiSuccess(result, result?.message);
  } catch (error: any) {
    // console.error("Unexpected error:", error?.message);
    return apiError(
      error?.message || "An unexpected error occurred while verifying account."
    );
  }
};

// // <!-- Login -->
// export const login = async (body: any) => {
//   try {
//     const response = await fetch(
//       `${API_URL}/auth/login`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           // Authorization: `Bearer ${session.accessToken}`,
//         },
//         body: JSON.stringify(body)
//       }
//     );

//     const result = await response.json();
//     // console.log("Fetch error response:", result);
//     if (!response.ok) {
//       return apiError(
//         result?.message || "An unexpected error occurred while login."
//       );
//     };

//     return apiSuccess(result, result?.message);
//   } catch (error: any) {
//     // console.error("Unexpected error:", error?.message);
//     return apiError(
//       error?.message || "An unexpected error occurred while login."
//     );
//   }
// };



// <!-- Validate Auth token -->
export const validateAuth = async () => {
  try {
    const response = await fetch(
      `${API_URL}/auth/validate-token`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `accessToken=${await getAccessToken()} ,refreshToken=${await getRefreshToken()}`,

        },
        credentials: "include",
      }
    );
    await setCookieHandler(response);

    const result = await response.json();
    // console.log("Fetch response:", result);
    if (!response.ok) {
      return apiError(
        result?.message || "An unexpected error occurred while validating auth."
      );
    };

    return apiSuccess(result, result?.message);
  } catch (error: any) {
    // console.error("Unexpected error:", error?.message);
    return apiError(
      error?.message || "An unexpected error occurred while validating auth."
    );
  }
};