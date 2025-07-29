"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AirportService = void 0;
const common_1 = require("@nestjs/common");
const csv_parse_1 = require("csv-parse");
const fs_1 = require("fs");
const path_1 = require("path");
let AirportService = class AirportService {
    constructor() {
        this.airports = [];
    }
    async onModuleInit() {
        const filePath = (0, path_1.join)(process.cwd(), 'data', 'airport.dat');
        const parser = (0, fs_1.createReadStream)(filePath).pipe((0, csv_parse_1.parse)({ delimiter: ',', quote: '"', relax_quotes: true }));
        for await (const record of parser) {
            const [id, name, city, country, iata, icao, lat, lon, alt, tz, dst, tzdb, type, source,] = record;
            this.airports.push({
                id: Number(id),
                name: name.replace(/"/g, ''),
                city: city.replace(/"/g, ''),
                country: country.replace(/"/g, ''),
                iata: iata.replace(/"/g, ''),
                icao: icao.replace(/"/g, ''),
                latitude: parseFloat(lat),
                longitude: parseFloat(lon),
                altitude: Number(alt),
                timezone: tz,
                dst,
                tzDatabaseTimeZone: tzdb,
                type,
                source,
            });
        }
        console.log(`Loaded ${this.airports.length} airports.`);
    }
    search(term) {
        const q = term.trim().toLowerCase();
        return this.airports
            .filter((a) => a.name.toLowerCase().includes(q) ||
            a.city.toLowerCase().includes(q) ||
            a.country.toLowerCase().includes(q) ||
            a.iata.toLowerCase() === q)
            .slice(0, 20);
    }
};
exports.AirportService = AirportService;
exports.AirportService = AirportService = __decorate([
    (0, common_1.Injectable)()
], AirportService);
//# sourceMappingURL=airport.service.js.map