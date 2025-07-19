"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeederCommand = void 0;
const common_1 = require("@nestjs/common");
const nest_commander_1 = require("nest-commander");
let SeederCommand = class SeederCommand extends nest_commander_1.CommandRunner {
    constructor() {
        super(...arguments);
        this.seeders = {};
    }
    registerSeeder(name, seeder) {
        this.seeders[name] = seeder;
    }
    async initSeeders() {
        console.log('Running seeders on application startup...');
        try {
            const toolkitSeeder = this.seeders['toolkit'];
            if (toolkitSeeder) {
                await toolkitSeeder.seed();
                console.log('Toolkit seeder completed successfully on startup.');
            }
            else {
                console.warn('Toolkit seeder not registered.');
            }
        }
        catch (error) {
            console.error('Error running toolkit seeder on startup:', error.message);
        }
    }
    async run(passedParams) {
        const [seederName] = passedParams;
        if (!seederName) {
            console.error('Error: Please specify a seeder to run.');
            return;
        }
        const seeder = this.seeders[seederName];
        if (!seeder) {
            console.error(`Error: Seeder "${seederName}" not found.`);
            return;
        }
        console.log(`Running seeder: ${seederName}`);
        try {
            await seeder.seed();
            console.log(`Seeder "${seederName}" completed successfully.`);
        }
        catch (error) {
            console.error(`Error running seeder "${seederName}":`, error.message);
        }
    }
};
exports.SeederCommand = SeederCommand;
exports.SeederCommand = SeederCommand = __decorate([
    (0, nest_commander_1.Command)({ name: 'seed', description: 'Run database seeders' }),
    (0, common_1.Injectable)()
], SeederCommand);
//# sourceMappingURL=seeder-command.js.map