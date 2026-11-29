const { Room } = require("colyseus");
const { Schema, MapSchema, defineTypes } = require("@colyseus/schema");

class Player extends Schema {
  constructor() {
    super();
    this.name = "Player";
    this.level = 1;
    this.x = 0;
    this.y = 0;
    this.z = 0;
  }
}
defineTypes(Player, { name: "string", level: "number", x: "number", y: "number", z: "number" });

class FruitSeasState extends Schema {
  constructor() {
    super();
    this.players = new MapSchema();
  }
}
defineTypes(FruitSeasState, { players: { map: Player } });

class FruitSeasRoom extends Room {
  onCreate() {
    this.maxClients = 20;
    this.setState(new FruitSeasState());

    this.onMessage("move", (client, message) => {
      const player = this.state.players.get(client.sessionId);
      if (!player || !message) return;
      for (const axis of ["x", "y", "z"]) {
        const value = Number(message[axis]);
        if (Number.isFinite(value)) player[axis] = Math.max(-10000, Math.min(10000, value));
      }
    });

    this.onMessage("rename", (client, message) => {
      const player = this.state.players.get(client.sessionId);
      if (!player) return;
      const name = String(message?.name || "Player").trim().slice(0, 16);
      player.name = name || "Player";
    });
  }

  onJoin(client) {
    const player = new Player();
    player.name = `Player${this.clients.length}`;
    this.state.players.set(client.sessionId, player);
  }

  onLeave(client) {
    this.state.players.delete(client.sessionId);
  }
}

module.exports = { FruitSeasRoom };
