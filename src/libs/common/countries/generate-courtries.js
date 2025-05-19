const fs = require('fs');
const path = require('path');

// Import all the packages for comprehensive data
const {
  countries: countryDataList,
  currencies: currencyDataList,
} = require('country-data');
const countriesList = require('countries-list');
const world = require('world-countries'); // More comprehensive data
const iso = require('iso-3166-1'); // ISO codes
const countryFlag = require('country-flag-emoji'); // Better emoji support

// Optional: You might also want these packages
// const countryCapitals = require('country-capitals'); // For capitals
// const countryTimezones = require('countries-and-timezones'); // For timezone data

// Read your existing countries.json file
const existingCountriesPath = path.join(__dirname, 'countries.json');
const existingCountries = require(existingCountriesPath);

console.log(`Processing ${existingCountries.length} countries...`);

// Helper function to find country in world-countries by various codes
const findWorldCountry = (code, name) => {
  return world.find(
    (c) =>
      c.cca2 === code ||
      c.cca3 === code ||
      c.name.common.toLowerCase() === name.toLowerCase() ||
      c.name.official.toLowerCase() === name.toLowerCase(),
  );
};

// Helper function to get continent from region
const getContinent = (region) => {
  const continentMap = {
    Africa: 'Africa',
    Americas: 'America',
    Asia: 'Asia',
    Europe: 'Europe',
    Oceania: 'Oceania',
    Antarctic: 'Antarctica',
  };
  return continentMap[region] || region;
};

// Enhance your existing data
const enhancedCountries = existingCountries.map((country) => {
  try {
    // Find country in various sources
    const matchedCountry = countryDataList.all.find(
      (c) => c.alpha2 === country.code,
    );

    const countryListInfo = countriesList.countries[country.code];
    const worldCountry = findWorldCountry(country.code, country.name);
    const isoInfo = iso.whereAlpha2(country.code);

    if (!matchedCountry && !worldCountry) {
      console.log(`No match found for ${country.code} (${country.name})`);
      return country;
    }

    // Get currency information
    const currencyCodes =
      matchedCountry?.currencies ||
      (worldCountry?.currencies ? Object.keys(worldCountry.currencies) : []);

    let primaryCurrency = null;
    let currencySymbol = '';

    if (currencyCodes.length > 0) {
      primaryCurrency = currencyDataList.all.find(
        (c) => c.code === currencyCodes[0],
      );

      // Try to get symbol from world-countries if not in currency data
      if (!primaryCurrency?.symbol && worldCountry?.currencies) {
        const worldCurrency = worldCountry.currencies[currencyCodes[0]];
        currencySymbol = worldCurrency?.symbol || '';
      } else {
        currencySymbol = primaryCurrency?.symbol || '';
      }
    }

    // Get languages - prioritize world-countries for better data
    let languages = [];
    if (worldCountry?.languages) {
      languages = Object.values(worldCountry.languages);
    } else if (matchedCountry?.languages) {
      languages = matchedCountry.languages;
    }

    // Get capitals - world-countries has the most reliable capital data
    let capital = '';
    if (worldCountry?.capital && worldCountry.capital.length > 0) {
      capital = worldCountry.capital[0]; // Primary capital
    }

    // Get comprehensive region data
    let region = '';
    let subregion = '';
    let continent = '';

    if (worldCountry) {
      region = worldCountry.region || '';
      subregion = worldCountry.subregion || '';
      continent = getContinent(worldCountry.region);
    } else if (countryListInfo) {
      region = countryListInfo.region || '';
      subregion = countryListInfo.subregion || '';
      continent = getContinent(countryListInfo.region);
    }

    // Get geographic data
    const latlng = worldCountry?.latlng || [];
    const latitude = latlng[0] || null;
    const longitude = latlng[1] || null;
    const area = worldCountry?.area || null;

    // Get population (if available)
    const population = worldCountry?.population || null;

    // Get borders
    const borders = worldCountry?.borders || [];

    // Get timezones
    const timezones = worldCountry?.timezones || [];

    // Get flag emoji (with fallback)
    let flagEmoji = country.emoji;
    try {
      const flagEmojiAlt = countryFlag.get(country.code);
      if (flagEmojiAlt && flagEmojiAlt.emoji) {
        flagEmoji = flagEmojiAlt.emoji;
      }
    } catch (e) {
      // Keep original emoji if flag package fails
    }

    // Get native names
    let nativeName = '';
    if (worldCountry?.name?.nativeName) {
      // Get the first native name available
      const nativeNames = Object.values(worldCountry.name.nativeName);
      if (nativeNames.length > 0) {
        nativeName = nativeNames[0].common || nativeNames[0].official || '';
      }
    }

    // Return enhanced country object
    return {
      ...country, // Keep existing fields (code, name, emoji)

      // Update emoji if we found a better one
      emoji: flagEmoji,

      // Add ISO codes
      alpha2: matchedCountry?.alpha2 || worldCountry?.cca2 || country.code,
      alpha3:
        matchedCountry?.alpha3 || worldCountry?.cca3 || isoInfo?.alpha3 || '',
      numeric: isoInfo?.numeric || worldCountry?.ccn3 || '',

      // Add status
      status: matchedCountry?.status || (worldCountry ? 'assigned' : 'unknown'),

      // Add names
      officialName: worldCountry?.name?.official || '',
      nativeName: nativeName,

      // Add currency information
      currencies: currencyCodes,
      currencyName: primaryCurrency?.name || '',
      currency: primaryCurrency?.code || currencyCodes[0] || '',
      currencySymbol: currencySymbol,

      // Add languages (as array of language names)
      languages: languages,

      // Add geographic and political information
      capital: capital,
      region: region,
      subregion: subregion,
      continent: continent,

      // Add geographic coordinates
      latitude: latitude,
      longitude: longitude,
      latlng: latlng,

      // Add area and population
      area: area, // in km²
      population: population,

      // Add calling codes
      countryCallingCodes:
        matchedCountry?.countryCallingCodes ||
        (worldCountry?.idd
          ? [
              `+${worldCountry.idd.root}${(worldCountry.idd.suffixes || [''])[0]}`,
            ]
          : []),

      // Add IOC code
      ioc: matchedCountry?.ioc || worldCountry?.cioc || '',

      // Add neighboring countries
      borders: borders,

      // Add timezone information
      timezones: timezones,

      // Add internet TLD
      tld: worldCountry?.tld || [],

      // Add UN membership
      unMember: worldCountry?.unMember || false,

      // Add independent status
      independent: worldCountry?.independent || null,

      // Add landlocked status
      landlocked: worldCountry?.landlocked || false,
    };
  } catch (error) {
    console.error(`Error processing ${country.code}: ${error.message}`);
    return country; // Return original if processing fails
  }
});

// Write the enhanced data to a new JSON file
const outputPath = path.join(__dirname, 'enhanceded-countries.json');
fs.writeFileSync(outputPath, JSON.stringify(enhancedCountries, null, 2));

console.log(`Enhanced data written to ${outputPath}`);
console.log(`Successfully processed ${enhancedCountries.length} countries`);

// Print sample of enhanced data
console.log('\nSample enhanced country data:');
console.log(JSON.stringify(enhancedCountries[0], null, 2));
