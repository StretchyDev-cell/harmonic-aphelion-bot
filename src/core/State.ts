import { BotAgent } from './BotAgent';

export interface State {
    name: string;
    onEnter: (bot: BotAgent) => void;
    onUpdate: (bot: BotAgent) => void;
    onExit: (bot: BotAgent) => void;
}
