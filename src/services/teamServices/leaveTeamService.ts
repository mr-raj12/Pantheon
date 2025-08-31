import axios from "axios";
import { ApiEndpoints } from "@/constants/ApiEndpoints";

export const leaveTeam = async ( payload: any): Promise<any> => {
  try {
    const response = await axios.post(
      `${ApiEndpoints.TEAM.LEAVE}`,
      { ...payload }, // request body
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Response:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Failed to leave team:", error);

    if (error.response?.status === 401) {
      throw new Error("Unauthorized - Please login again");
    }

    throw new Error(error.response?.data?.message || "Failed to fetch team details");
  }
};
