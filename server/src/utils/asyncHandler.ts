// src/utils/asyncHandler.ts

import { RequestHandler } from "express";

export const asyncHandler = (
  handler: RequestHandler
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve()
      .then(() => handler(req, res, next))
      .catch(next);
  };
};