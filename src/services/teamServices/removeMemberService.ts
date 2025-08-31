import axios from "axios";
import { ApiEndpoints } from "@/constants/ApiEndpoints";

export const removeMember = async ( payload: any): Promise<any> => {
  try {
    const response = await axios.post(
      `${ApiEndpoints.TEAM.REMOVE}`,
      { ...payload }, // request body
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Team member removed:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Failed to remove team member:", error);

    if (error.response?.status === 401) {
      throw new Error("Unauthorized - Please login again");
    }

    throw new Error(error.response?.data?.message || "Failed to remove team member");
  }
};
