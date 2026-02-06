import { BotAgent } from '../core/BotAgent';

export interface BotEvent {
    name: string;
    once?: boolean;
    execute: (bot: BotAgent, ...args: any[]) => void;
}
