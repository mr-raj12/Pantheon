import axios from "axios";

interface RegisterEventPayload {
  teamId: string;
  teamCode: string;
  eventId: string;
  eventName: string;
  memberIds: string[];
}

export const registerForEvent = async (payload: RegisterEventPayload): Promise<any> => {
  try {
    const response = await axios.post(
      `/api/events/register`,
      payload,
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

    if (error.response?.status === 400) {
      throw new Error(error.response?.data?.error || "Invalid request. Please check your input.");
    }

    if (error.response?.status === 500) {
      throw new Error("Server error. Please try again later.");
    }

    // For network errors or other issues
    if (!error.response) {
      throw new Error("Network error. Please check your connection and try again.");
    }

    // Fallback error message
    throw new Error(error.response?.data?.error || "Failed to register for event. Please try again.");
  }
};

export const checkRegistrationStatus = async (eventId: string, teamCode: string): Promise<any> => {
  try {
    const response = await axios.get(
      `/api/events/${eventId}/registrations?teamCode=${teamCode}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return { registered: false };
    }

    throw new Error(error.response?.data?.error || "Failed to check registration status.");
  }
};
