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

    console.log("Team created:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Failed to create team:", error);

    if (error.response?.status === 401) {
      throw new Error("Unauthorized - Please login again");
    }

    throw new Error(error.response?.data?.message || "Failed to create post");
  }
};
