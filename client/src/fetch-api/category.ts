"use server";
import { API_URL } from "@/lib/secret";
import { apiError, apiSuccess } from "./api-response";
import { revalidatePath, revalidateTag } from "next/cache";

export const revalidateCategory = async () => {
  // Revalidate cache tag
  revalidateTag("categories");
  revalidateTag("category");
  revalidatePath("/");
};

// <!-- Public API: Get all categories -->
export const getAllCategories = async () => {
  try {
    const response = await fetch(
      `${API_URL}/category`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${session.accessToken}`,
        },
        next: { tags: ["categories"] },
        cache: "force-cache",
      }
    );

    const result = await response.json();
    // console.log("Fetch error response:", result);
    if (!response.ok) {
      return apiError(
        result?.message || "An unexpected error occurred while fetching categories."
      );
    };

    return apiSuccess(result, result?.message);
  } catch (error: any) {
    // console.error("Unexpected error:", error?.message);
    return apiError(
      error?.message || "An unexpected error occurred while fetching agents."
    );
  }
};