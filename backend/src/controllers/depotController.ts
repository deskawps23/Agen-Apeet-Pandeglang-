import { Request, Response } from "express";
import { pool } from "../config/db";

export async function getNearestDepot(req: Request, res: Response): Promise<void> {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  try {
    const r = await pool.query("SELECT * FROM depots ORDER BY id ASC LIMIT 5");
    res.json({ success: true, data: r.rows, query: { lat, lng } });
  } catch (err) {
    res.status(500).json({ success: false, message: (err as Error).message });
  }
}

export async function getProductsByDepot(req: Request, res: Response): Promise<void> {
  const depotId = req.query.depot_id;
  try {
    const r = depotId
      ? await pool.query("SELECT * FROM products WHERE depot_id = $1::uuid ORDER BY id ASC", [depotId])
      : await pool.query("SELECT * FROM products ORDER BY id ASC");
    res.json({ success: true, data: r.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: (err as Error).message });
  }
}
