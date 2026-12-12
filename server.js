
const express = require("express");
const http = require("http");
const { Server, Room } = require("colyseus");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    game: "ULTIMATE FOOTBALL 2027",
    server: "MAIN SERVER 2",
    status: "online",
    version: "2.0.0"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

class FootballRoom extends Room {
  onCreate() {
    this.maxClients = 22;

    this.onMessage("player-action", (client, data) => {
      this.broadcast("player-action", {
        playerId: client.sessionId,
        data
      }, { except: client });
    });
  }

  onJoin(client) {
    console.log("Player joined:", client.sessionId);
  }

  onLeave(client) {
    console.log("Player left:", client.sessionId);
  }
}

const server = http.createServer(app);

const gameServer = new Server({ server });

gameServer.define("football", FootballRoom);

const PORT = process.env.PORT || 3000;

gameServer.listen(PORT).then(() => {
  console.log("ULTIMATE FOOTBALL 2027 SERVER 2 running on", PORT);
});
