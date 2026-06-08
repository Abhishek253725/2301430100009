
const calculatePriority = (n) => {
  let score = 0;

  if (n.Type === "Placement") score += 50;
  if (n.Type === "Result") score += 40;
  if (n.Type === "Event") score += 30;

  if ((n.Message || "").toLowerCase().includes("urgent")) score += 20;
  if ((n.Message || "").toLowerCase().includes("hiring")) score += 15;

  const diff = (Date.now() - new Date(n.Timestamp)) / 3600000;
  if (diff < 1) score += 30;
  else if (diff < 24) score += 20;
  else if (diff < 72) score += 10;

  return score;
};

module.exports = { calculatePriority };
