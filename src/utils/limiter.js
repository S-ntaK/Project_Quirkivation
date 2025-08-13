// Temporary in-memory limit tracker (replace with Redis/DB later)
const userQuoteUsage = {};

export function checkUserDailyLimit(userId, maxQuotes) {
    const today = new Date().toISOString().split("T")[0];
    if (!userQuoteUsage[userId] || userQuoteUsage[userId].date !== today) {
        userQuoteUsage[userId] = { date: today, count: 0 };
    }

    if (userQuoteUsage[userId].count >= maxQuotes) return false;

    userQuoteUsage[userId].count++;
    return true;
}
