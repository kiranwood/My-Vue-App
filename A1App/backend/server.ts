import express, { type Request, type Response } from "express";
import cors from "cors";

type LeaderboardItem = {
    player: string;
    date: string;
    score: number;
    id: number;
};

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/api/ping", (req: Request, res: Response) => {
    res.json({ message: "OK" });
});

app.get("/api/leaderboard-summary", (req: Request, res: Response) => {
    const summaryData: LeaderboardItem[] = [
        { player: "Fish", score: 9999, id: 532, date: "03/05/2034"},
        { player: "Raf", score: 432, id: 650, date: "14/04/2030" },
        { player: "Kiran", score: 1, id: 164, date: "09/03/2022" },
        { player: "Jim", score: -83, id: 352, date: "18/08/2017" },
        { player: "Jim", score: -84, id: 755, date: "05/09/2019" },
        { player: "Jim", score: -85, id: 960, date: "26/06/2026" },
        { player: "Jim", score: -86, id: 715, date: "07/09/2009" },
    ];

    res.json(summaryData);
});

app.listen(PORT, () => {
    console.log(`Backend server is running at http://localhost:${PORT}`);
});
