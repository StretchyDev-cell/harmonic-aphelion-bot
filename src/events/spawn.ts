import { BotEvent } from '../core/BotEvent';
import { BotAgent } from '../core/BotAgent';

const event: BotEvent = {
    name: 'spawn',
    once: true,
    execute: (botAgent: BotAgent) => {
        console.log(`[Event] Bot ${botAgent.name} has spawned and is ready!`);
        botAgent.bot.chat("Hello world! I am online.");
    }
};

export default event;
