import  type{ Request, Response } from "express";
import { SearchService } from "./search.service";

export class SearchController {
  static async search(req: Request, res: Response) {
    const { q, city, state } = req.query;

    if (!q || typeof q !== "string") {
      return res.status(400).json({ error: "Search query is required" });
    }

    const results = await SearchService.search(
      q,
      city as string | undefined,
      state as string | undefined
    );

    res.json({
      query: q,
      count: results.length,
      results,
    });
  }
}
