import { BotAgent } from './core/BotAgent';
import { Dashboard } from './web/Dashboard';
import * as dotenv from 'dotenv';
dotenv.config();

const options = {
    host: process.env.MC_HOST || 'localhost',
    port: parseInt(process.env.MC_PORT || '25565'),
    username: process.env.MC_USERNAME || 'BotAgent',
    version: process.env.MC_VERSION || '1.20.1'
};

console.log(`Starting bot with options: ${JSON.stringify(options)}`);
const botAgent = new BotAgent(options);

import { IdleState } from './behaviors/IdleState';
const idleState = new IdleState();
botAgent.stateManager.registerState(idleState);

// Transition to Idle when spawned
botAgent.on('spawn', () => {
    botAgent.stateManager.transition('Idle');
});

const dashboard = new Dashboard(botAgent);
dashboard.start();
