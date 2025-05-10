// src/airports/airport.service.ts

import { Injectable, OnModuleInit } from '@nestjs/common';
import { parse } from 'csv-parse';
import { createReadStream } from 'fs';
import { join } from 'path';
import { Airport } from '../dto/airtport.dto';

@Injectable()
export class AirportService implements OnModuleInit {
  private airports: Airport[] = [];

  async onModuleInit() {
    const filePath = join(process.cwd(), 'data', 'airport.dat');
    const parser = createReadStream(filePath).pipe(
      parse({ delimiter: ',', quote: '"', relax_quotes: true }),
    );

    for await (const record of parser) {
      const [
        id,
        name,
        city,
        country,
        iata,
        icao,
        lat,
        lon,
        alt,
        tz,
        dst,
        tzdb,
        type,
        source,
      ] = record;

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

  /**
   * Simple case-insensitive substring search on name, city, country or IATA.
   */
  search(term: string): Airport[] {
    const q = term.trim().toLowerCase();
    return this.airports
      .filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q) ||
          a.country.toLowerCase().includes(q) ||
          a.iata.toLowerCase() === q,
      )
      .slice(0, 20); // limit to first 20
  }
}
