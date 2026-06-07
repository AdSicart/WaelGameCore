// core/GameCore.ts
export interface ShipStats {
  hull: number;
  energy: number;
  modules: string[];
}

export interface AgentHelper {
  id: string;
  skills: string[];
  loyalty: number;
}

export class GameCore {
  private ship: ShipStats;
  private helper: AgentHelper;
  private currentLevel: string;
  private inventory: Map<string, number>;

  constructor() {
    this.ship = { hull: 100, energy: 80, modules: [] };
    this.helper = { id: "WaelSeed1", skills: ["spy", "scan"], loyalty: 90 };
    this.inventory = new Map();
    this.currentLevel = "start";
  }

  explore(levelData: any): { discoveries: string[]; rewards: any } {
    // Logique exploration à implémenter
    return { discoveries: [], rewards: {} };
  }

  handleQuest(questId: string, action: string): boolean {
    // Logique enquête/espionnage
    return true;
  }

  evolveShip(module: string): void {
    this.ship.modules.push(module);
    // RPG upgrade
  }

  toAgentJSON() {
    return { ship: this.ship, helper: this.helper, level: this.currentLevel };
  }

  fromAgentUpdate(data: any) {
    // Sync avec agents ACP/MCP
  }
}
