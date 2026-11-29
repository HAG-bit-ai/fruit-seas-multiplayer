const express = require("express");
const http = require("http");
const { Server } = require("colyseus");
const { FruitSeasRoom } = require("./rooms/FruitSeasRoom");

const app = express();
app.get("/", (_req, res) => res.json({ game: "Fruit Seas", status: "multiplayer server running" }));
app.get("/health", (_req, res) => res.send("ok"));

const server = http.createServer(app);
const gameServer = new Server({ server });
gameServer.define("fruit_seas", FruitSeasRoom);
const port = process.env.PORT || 2567;
gameServer.listen(port);
console.log(`Fruit Seas server listening on ${port}`);
