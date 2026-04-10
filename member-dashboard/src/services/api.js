const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://task.moraspirit.com/api";

// Fetch all members
export const getMembers = async () => {
  try {
    const response = await fetch(`${BASE_URL}/members`);

    if (!response.ok) {
      throw new Error("Failed to fetch members");
    }

    const data = await response.json();
    return data.members; // return only members array
  } catch (error) {
    console.error("Error fetching members:", error);
    throw error;
  }
};

// Check availability
export const checkAvailability = async (msp_id, date) => {
  try {
    const response = await fetch(`${BASE_URL}/availability/check`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ msp_id, date }),
    });

    if (!response.ok) {
      throw new Error("Failed to check availability");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error checking availability:", error);
    throw error;
  }
};