import axios from "axios";
import { ApiEndpoints } from "@/constants/ApiEndpoints";

export const joinTeam = async ( payload: any): Promise<any> => {
  try {
    const response = await axios.post(
      `${ApiEndpoints.TEAM.JOIN}`,
      { ...payload }, // request body
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 401) {
      throw new Error("Unauthorized - Please login again");
    }

    if (error.response?.status === 404) {
      throw new Error("Team not found. Please check the team ID and try again.");
    }

    if (error.response?.status === 400) {
      throw new Error(error.response?.data?.message || "Invalid request. Please check your input.");
    }

    if (error.response?.status === 409) {
      throw new Error("You are already a member of this team or another team.");
    }

    if (error.response?.status === 403) {
      throw new Error("Access denied. You don't have permission to join this team.");
    }

    // For other server errors (5xx)
    if (error.response?.status >= 500) {
      throw new Error("Server error. Please try again later.");
    }

    // For network errors or other issues
    if (!error.response) {
      throw new Error("Network error. Please check your connection and try again.");
    }

    // Fallback error message
    throw new Error(error.response?.data?.message || "Failed to join team. Please try again.");
  }
};
