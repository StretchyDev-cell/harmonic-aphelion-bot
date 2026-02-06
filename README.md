# Harmonic Aphelion Bot 🤖
> Advanced, Modular, and Extensible Minecraft Bot Framework built with TypeScript.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Mineflayer](https://img.shields.io/badge/Mineflayer-Support-orange?style=for-the-badge)

**Harmonic Aphelion** is a next-generation Minecraft bot framework designed for developers who need more than just a simple script. It features a robust **State Machine** for complex AI behaviors, a **Real-time Web Dashboard** for monitoring, and a fully modular plugin system.

## ✨ Key Features

- **🧠 State Machine AI**: Built-in `StateManager` allows for complex, transition-based behavior (Idle, Combat, Pathfinding).
- **📊 Web Dashboard**: Monitor your bot's health, inventory, and location in real-time via a sleek Web UI (Express + Socket.IO).
- **🔌 Event-Driven Architecture**: Modular `EventLoader` makes adding new functionality as simple as dropping a file into `src/events/`.
- **🛡️ Type-Safe**: Written 100% in TypeScript for maximum reliability and developer experience.
- **🔋 Batteries Included**: Comes pre-configured with `mineflayer-pathfinder`, `mineflayer-armor-manager`, and `mineflayer-auto-eat`.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Minecraft Server (1.8 - 1.20+)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/YOUR_USERNAME/harmonic-aphelion.git
    cd harmonic-aphelion
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure**
    Create a `.env` file in the root directory:
    ```env
    MC_HOST=localhost
    MC_PORT=25565
    MC_USERNAME=AphelionBot
    MC_VERSION=1.20.1
    ```

4.  **Run**
    ```bash
    npm start
    ```

5.  **Access Dashboard**
    Open `http://localhost:3000` in your browser.

## 🛠️ Development

### Project Structure
```
src/
├── behaviors/    # State Machine States (Idle, Combat, etc.)
├── core/         # Core Bot Logic (Agent, EventLoader, StateManager)
├── events/       # Event Handlers (spawn, chat, etc.)
├── web/          # Dasboard Backend & Frontend
└── index.ts      # Entry Point
```

### Adding a New State
Create a new file in `src/behaviors/`:
```typescript
import { State } from '../core/State';
import { BotAgent } from '../core/BotAgent';

export class MyNewState implements State {
    name = 'MyState';
    
    onEnter(bot: BotAgent) { ... }
    onUpdate(bot: BotAgent) { ... }
    onExit(bot: BotAgent) { ... }
}
```

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
MIT
