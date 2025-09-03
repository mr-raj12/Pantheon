import axios from "axios";
import { ApiEndpoints } from "@/constants/ApiEndpoints";

export const createTeam = async ( payload: any): Promise<any> => {
  try {
    const response = await axios.post(
      `${ApiEndpoints.TEAM.CREATE}`,
      { ...payload }, // request body
      {
        headers: {
          "Content-Type": "application/json",
          // Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    if (error.response?.status === 401) {
      throw new Error("Unauthorized - Please login again");
    }

    if (error.response?.status === 400) {
      throw new Error(error.response?.data?.error || "Invalid team data provided");
    }

    if (error.response?.status >= 500) {
      throw new Error("Server error. Please try again later.");
    }

    // For network errors or other issues
    if (!error.response) {
      throw new Error("Network error. Please check your connection and try again.");
    }

    throw new Error(error.response?.data?.error || error.response?.data?.message || "Failed to create team");
  }
};
