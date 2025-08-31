import axios from "axios";
import { ApiEndpoints } from "@/constants/ApiEndpoints";

export const deleteTeam = async ( payload: any): Promise<any> => {
  try {
    const response = await axios.post(
      `${ApiEndpoints.TEAM.DELETE}`,
      { ...payload }, // request body
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Team Deleted:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Failed to delete team:", error);

    if (error.response?.status === 401) {
      throw new Error("Unauthorized - Please login again");
    }

    throw new Error(error.response?.data?.message || "Failed to delete team");
  }
};
