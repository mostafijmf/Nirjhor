"use server";
import { API_URL } from "@/lib/secret";
import { apiError, apiSuccess } from "./api-response";
import { getAccessToken } from "./cookie-handler";
import { ROUTES } from "@/lib/routes";
import { revalidatePath, revalidateTag } from "next/cache";

// Revalidate User cache
export const revalidateCategory = async () => {
  revalidateTag("users", "");
  revalidateTag("user", "");
  revalidatePath(ROUTES.dashboard.profile);
};

// <!-- Get user -->
export const getUser = async () => {
  try {
    const response = await fetch(
      `${API_URL}/users/get-profile`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `accessToken=${await getAccessToken()}`,
        },
        credentials: "include",
        cache: "no-store",
        next: { tags: ["user"] }
      }
    );

    const result = await response.json();
    // console.log("Fetch error response:", result);
    if (!response.ok) {
      return apiError(
        result?.message || "An unexpected error occurred while fetching user."
      );
    };

    return apiSuccess(result, result?.message);
  } catch (error: any) {
    // console.error("Unexpected error:", error?.message);
    return apiError(
      error?.message || "An unexpected error occurred while fetching user."
    );
  }
};

// <!-- Update user -->
export const updateUserById = async (id: string, body: any) => {
  try {
    const response = await fetch(
      `${API_URL}/users/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `accessToken=${await getAccessToken()}`,
        },
        credentials: "include",
        body: JSON.stringify(body)
      }
    );

    const result = await response.json();
    // console.log("Fetch error response:", result);
    if (!response.ok) {
      return apiError(
        result?.message || "An unexpected error occurred while updating user."
      );
    };
    await revalidateCategory();

    return apiSuccess(result, result?.message);

  } catch (error: any) {
    // console.error("Unexpected error:", error?.message);
    return apiError(
      error?.message || "An unexpected error occurred while updating user."
    );
  }
};

// <!-- Update user password -->
export const updateUserPasswordById = async (id: string, body: any) => {
  try {
    const response = await fetch(
      `${API_URL}/users/update-password/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `accessToken=${await getAccessToken()}`,
        },
        credentials: "include",
        body: JSON.stringify(body)
      }
    );

    const result = await response.json();
    // console.log("Fetch error response:", result);
    if (!response.ok) {
      return apiError(
        result?.message || "An unexpected error occurred while updating password."
      );
    };
    await revalidateCategory();

    return apiSuccess(result, result?.message);

  } catch (error: any) {
    // console.error("Unexpected error:", error?.message);
    return apiError(
      error?.message || "An unexpected error occurred while updating password."
    );
  }
};