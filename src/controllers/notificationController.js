
const service = require("../services/notificationService");

const getTopNotifications = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit || 10);
    const data = await service.fetchAndProcessNotifications(limit);

    return res.json({
      success: true,
      count: data.length,
      notifications: data
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

module.exports = { getTopNotifications };
