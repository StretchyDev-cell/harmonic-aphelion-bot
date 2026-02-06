import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { BotAgent } from '../core/BotAgent';

export class Dashboard {
    private app: express.Application;
    private server: http.Server;
    private io: Server;
    private botAgent: BotAgent;
    private port: number;

    constructor(botAgent: BotAgent, port: number = 3000) {
        this.botAgent = botAgent;
        this.port = port;
        this.app = express();
        this.app.use(cors());
        this.app.use(express.static('public')); // Serve static files
        this.server = http.createServer(this.app);
        this.io = new Server(this.server, {
            cors: {
                origin: "*",
                methods: ["GET", "POST"]
            }
        });

        this.setupRoutes();
        this.setupSocket();
    }

    private setupRoutes() {
        this.app.get('/api/status', (req, res) => {
            res.json({
                online: this.botAgent.isRunning(),
                username: this.botAgent.name,
                // Add more status info here
            });
        });
    }

    private setupSocket() {
        this.io.on('connection', (socket) => {
            console.log('Dashboard client connected');

            // Send initial state
            socket.emit('status', {
                online: this.botAgent.isRunning(),
                username: this.botAgent.name
            });

            socket.on('disconnect', () => {
                console.log('Dashboard client disconnected');
            });
        });

        // Listen for bot events and broadcast
        this.botAgent.on('spawn', () => this.io.emit('log', 'Bot spawned'));
        this.botAgent.on('error', (err) => this.io.emit('log', `Error: ${err.message}`));
        this.botAgent.on('end', () => this.io.emit('log', 'Bot disconnected'));
    }

    public start() {
        this.server.listen(this.port, () => {
            console.log(`Dashboard running on http://localhost:${this.port}`);
        });
    }
}
