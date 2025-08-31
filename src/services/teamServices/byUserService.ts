import axios from "axios";
import { ApiEndpoints } from "@/constants/ApiEndpoints";

export const byUserTeam = async ( payload: any): Promise<any> => {
  try {
    const response = await axios.post(
      `${ApiEndpoints.TEAM.BY_USER}`,
      { ...payload }, // request body
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Team details:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Failed to fetch team details:", error);

    if (error.response?.status === 401) {
      throw new Error("Unauthorized - Please login again");
    }

    throw new Error(error.response?.data?.message || "Failed to fetch team details");
  }
};
