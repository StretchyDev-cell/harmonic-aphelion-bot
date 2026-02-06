import mineflayer from 'mineflayer';
import { EventEmitter } from 'events';
import { pathfinder } from 'mineflayer-pathfinder';
import { EventLoader } from './EventLoader';
import { StateManager } from './StateManager';
import path from 'path';

// CommonJS import compatibility
const armorManager = require('mineflayer-armor-manager');
const autoEat = require('mineflayer-auto-eat');

export class BotAgent extends EventEmitter {
    public bot: mineflayer.Bot;
    public name: string;
    private eventLoader: EventLoader;
    public stateManager: StateManager;

    constructor(options: mineflayer.BotOptions) {
        super();
        this.name = options.username;
        this.bot = mineflayer.createBot(options);
        this.initializePlugins();

        this.stateManager = new StateManager(this);
        this.eventLoader = new EventLoader(this);
        this.eventLoader.loadEvents(path.join(__dirname, '../events'));

        this.registerInternalEvents();
        this.startUpdateLoop();
    }

    private initializePlugins() {
        this.bot.loadPlugin(pathfinder);
        this.bot.loadPlugin(armorManager);
        this.bot.loadPlugin(autoEat);
    }

    private registerInternalEvents() {
        this.bot.on('spawn', () => {
            this.emit('spawn');
        });

        this.bot.on('error', (err) => {
            console.error(`Bot error: ${err.message}`);
            this.emit('error', err);
        });

        this.bot.on('end', () => {
            this.emit('end');
        });
    }

    private startUpdateLoop() {
        setInterval(() => {
            this.stateManager.update();
        }, 50); // 20 TPS
    }

    public isRunning(): boolean {
        return !!this.bot;
    }
}
