import { Request, Response, NextFunction } from "express";
import { auth } from "../lib/auth";
import { fromNodeHeaders } from "better-auth/node";

export const authenticateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      res.status(401).json({
        success: false,
        message: "Please log in to continue",
        data: null,
        meta: null,
      });
      return;
    }

    (req as any).user = session.user;
    (req as any).session = session.session;

    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Session expired. Please log in again",
      data: null,
      meta: null,
    });
  }
};