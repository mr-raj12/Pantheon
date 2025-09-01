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
        validateStatus: function (status) {
          // Accept 200-299 and 404 as successful responses
          return (status >= 200 && status < 300) || status === 404;
        },
      }
    );

    // If 404, user is not part of any team
    if (response.status === 404) {
      console.log("User is not part of any team");
      return { team: null };
    }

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
