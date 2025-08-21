import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { app } from "./app";
import { connectMongo, disconnectMongo } from "./db";

const PORT = Number(process.env.PORT) || 4000;

async function main() {
  await connectMongo();
  app.listen(PORT, () => {
    console.log(`HTTP server listening on :${PORT}`);
  });
}

main().catch((err) => {
  console.error("Startup error", err);
  process.exit(1);
});

process.on("SIGINT", async () => {
  await disconnectMongo();
  process.exit(0);
});
