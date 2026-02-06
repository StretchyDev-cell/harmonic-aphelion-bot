import { BotAgent } from './BotAgent';
import { State } from './State';

export class StateManager {
    private botAgent: BotAgent;
    private currentState: State | null = null;
    private states: Map<string, State> = new Map();

    constructor(botAgent: BotAgent) {
        this.botAgent = botAgent;
    }

    public registerState(state: State) {
        this.states.set(state.name, state);
    }

    public transition(stateName: string) {
        const newState = this.states.get(stateName);
        if (!newState) {
            console.error(`State ${stateName} not found!`);
            return;
        }

        if (this.currentState) {
            this.currentState.onExit(this.botAgent);
        }

        console.log(`Transitioning to state: ${stateName}`);
        this.currentState = newState;
        this.currentState.onEnter(this.botAgent);
    }

    public update() {
        if (this.currentState) {
            this.currentState.onUpdate(this.botAgent);
        }
    }

    public getCurrentStateName(): string {
        return this.currentState ? this.currentState.name : 'None';
    }
}
