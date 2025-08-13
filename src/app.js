import express from "express";
import quotesRouter from "./routes/quotes.js";

const app = express();

app.use(express.json());
app.use("/api/v1", quotesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));