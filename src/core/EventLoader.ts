import { BotAgent } from './BotAgent';
import { BotEvent } from './BotEvent';
import fs from 'fs';
import path from 'path';

export class EventLoader {
    private botAgent: BotAgent;

    constructor(botAgent: BotAgent) {
        this.botAgent = botAgent;
    }

    public loadEvents(eventsDir: string) {
        const files = fs.readdirSync(eventsDir).filter(file => file.endsWith('.ts') || file.endsWith('.js'));

        for (const file of files) {
            const eventPath = path.join(eventsDir, file);
            // Dynamic import/require
            const eventModule = require(eventPath);
            const event: BotEvent = eventModule.default || eventModule;

            if (event.once) {
                this.botAgent.bot.once(event.name as any, (...args: any[]) => event.execute(this.botAgent, ...args));
            } else {
                this.botAgent.bot.on(event.name as any, (...args: any[]) => event.execute(this.botAgent, ...args));
            }
            console.log(`Loaded event: ${event.name}`);
        }
    }
}
