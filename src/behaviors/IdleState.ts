import { State } from '../core/State';
import { BotAgent } from '../core/BotAgent';

export class IdleState implements State {
    name = 'Idle';
    private lastLookTime = 0;

    onEnter(bot: BotAgent) {
        bot.bot.chat("I am now idling.");
    }

    onUpdate(bot: BotAgent) {
        // Randomly look around every 3 seconds
        if (Date.now() - this.lastLookTime > 3000) {
            const yaw = Math.random() * Math.PI * 2;
            const pitch = (Math.random() * Math.PI / 2) - (Math.PI / 4);
            bot.bot.look(yaw, pitch);
            this.lastLookTime = Date.now();
        }
    }

    onExit(bot: BotAgent) {
        bot.bot.chat("Leaving idle state.");
    }
}
