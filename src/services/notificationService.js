
const axios = require("axios");
const { API_URL } = require("../config/apiConfig");
const { calculatePriority } = require("../utils/priorityScorer");

const fetchAndProcessNotifications = async (topN) => {
  try {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization: process.env.TOKEN || "Bearer test"
      }
    });

    let notifications = response.data.notifications || [];

    notifications = notifications.map(n => ({
      ...n,
      priority: calculatePriority(n)
    }));

    notifications.sort((a, b) => b.priority - a.priority);

    return notifications.slice(0, topN);

  } catch (error) {
    // handle API failure gracefully
    console.log("API Error:", error.response?.data || error.message);
    return [];
  }
};

module.exports = { fetchAndProcessNotifications };
