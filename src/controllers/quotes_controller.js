import { fetchRandomQuotes } from "../services/quotes_service.js";
import { checkUserDailyLimit } from "../utils/limiter.js";

export async function getDailyQuotes(req, res) {
    try {
        const userId = req.headers["x-user-id"] || "guest"; // Replace with auth later

        // Check if user already got their 5 quotes
        if (!checkUserDailyLimit(userId, 5)) {
            return res.status(429).json({ error: "Daily Quotes limit reached" });
        }

        const quotes = await fetchRandomQuotes();
        res.json({ quotes });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
}