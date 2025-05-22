// const fs = require('fs');
// const path = require('path');

// // Import all the packages for comprehensive data
// const {
//   countries: countryDataList,
//   currencies: currencyDataList,
// } = require('country-data');
// const countriesList = require('countries-list');
// const world = require('world-countries'); // More comprehensive data
// const iso = require('iso-3166-1'); // ISO codes
// const countryFlag = require('country-flag-emoji'); // Better emoji support

// // Optional: You might also want these packages
// // const countryCapitals = require('country-capitals'); // For capitals
// // const countryTimezones = require('countries-and-timezones'); // For timezone data

// // Read your existing countries.json file
// const existingCountriesPath = path.join(__dirname, 'countries.json');
// const existingCountries = require(existingCountriesPath);

// console.log(`Processing ${existingCountries.length} countries...`);

// // Helper function to find country in world-countries by various codes
// const findWorldCountry = (code, name) => {
//   return world.find(
//     (c) =>
//       c.cca2 === code ||
//       c.cca3 === code ||
//       c.name.common.toLowerCase() === name.toLowerCase() ||
//       c.name.official.toLowerCase() === name.toLowerCase(),
//   );
// };

// // Helper function to get continent from region
// const getContinent = (region) => {
//   const continentMap = {
//     Africa: 'Africa',
//     Americas: 'America',
//     Asia: 'Asia',
//     Europe: 'Europe',
//     Oceania: 'Oceania',
//     Antarctic: 'Antarctica',
//   };
//   return continentMap[region] || region;
// };

// // Enhance your existing data
// const enhancedCountries = existingCountries.map((country) => {
//   try {
//     // Find country in various sources
//     const matchedCountry = countryDataList.all.find(
//       (c) => c.alpha2 === country.code,
//     );

//     const countryListInfo = countriesList.countries[country.code];
//     const worldCountry = findWorldCountry(country.code, country.name);
//     const isoInfo = iso.whereAlpha2(country.code);

//     if (!matchedCountry && !worldCountry) {
//       console.log(`No match found for ${country.code} (${country.name})`);
//       return country;
//     }

//     // Get currency information
//     const currencyCodes =
//       matchedCountry?.currencies ||
//       (worldCountry?.currencies ? Object.keys(worldCountry.currencies) : []);

//     let primaryCurrency = null;
//     let currencySymbol = '';

//     if (currencyCodes.length > 0) {
//       primaryCurrency = currencyDataList.all.find(
//         (c) => c.code === currencyCodes[0],
//       );

//       // Try to get symbol from world-countries if not in currency data
//       if (!primaryCurrency?.symbol && worldCountry?.currencies) {
//         const worldCurrency = worldCountry.currencies[currencyCodes[0]];
//         currencySymbol = worldCurrency?.symbol || '';
//       } else {
//         currencySymbol = primaryCurrency?.symbol || '';
//       }
//     }

//     // Get languages - prioritize world-countries for better data
//     let languages = [];
//     if (worldCountry?.languages) {
//       languages = Object.values(worldCountry.languages);
//     } else if (matchedCountry?.languages) {
//       languages = matchedCountry.languages;
//     }

//     // Get capitals - world-countries has the most reliable capital data
//     let capital = '';
//     if (worldCountry?.capital && worldCountry.capital.length > 0) {
//       capital = worldCountry.capital[0]; // Primary capital
//     }

//     // Get comprehensive region data
//     let region = '';
//     let subregion = '';
//     let continent = '';

//     if (worldCountry) {
//       region = worldCountry.region || '';
//       subregion = worldCountry.subregion || '';
//       continent = getContinent(worldCountry.region);
//     } else if (countryListInfo) {
//       region = countryListInfo.region || '';
//       subregion = countryListInfo.subregion || '';
//       continent = getContinent(countryListInfo.region);
//     }

//     // Get geographic data
//     const latlng = worldCountry?.latlng || [];
//     const latitude = latlng[0] || null;
//     const longitude = latlng[1] || null;
//     const area = worldCountry?.area || null;

//     // Get population (if available)
//     const population = worldCountry?.population || null;

//     // Get borders
//     const borders = worldCountry?.borders || [];

//     // Get timezones
//     const timezones = worldCountry?.timezones || [];

//     // Get flag emoji (with fallback)
//     let flagEmoji = country.emoji;
//     try {
//       const flagEmojiAlt = countryFlag.get(country.code);
//       if (flagEmojiAlt && flagEmojiAlt.emoji) {
//         flagEmoji = flagEmojiAlt.emoji;
//       }
//     } catch (e) {
//       // Keep original emoji if flag package fails
//     }

//     // Get native names
//     let nativeName = '';
//     if (worldCountry?.name?.nativeName) {
//       // Get the first native name available
//       const nativeNames = Object.values(worldCountry.name.nativeName);
//       if (nativeNames.length > 0) {
//         nativeName = nativeNames[0].common || nativeNames[0].official || '';
//       }
//     }

//     // Return enhanced country object
//     return {
//       ...country, // Keep existing fields (code, name, emoji)

//       // Update emoji if we found a better one
//       emoji: flagEmoji,

//       // Add ISO codes
//       alpha2: matchedCountry?.alpha2 || worldCountry?.cca2 || country.code,
//       alpha3:
//         matchedCountry?.alpha3 || worldCountry?.cca3 || isoInfo?.alpha3 || '',
//       numeric: isoInfo?.numeric || worldCountry?.ccn3 || '',

//       // Add status
//       status: matchedCountry?.status || (worldCountry ? 'assigned' : 'unknown'),

//       // Add names
//       officialName: worldCountry?.name?.official || '',
//       nativeName: nativeName,

//       // Add currency information
//       currencies: currencyCodes,
//       currencyName: primaryCurrency?.name || '',
//       currency: primaryCurrency?.code || currencyCodes[0] || '',
//       currencySymbol: currencySymbol,

//       // Add languages (as array of language names)
//       languages: languages,

//       // Add geographic and political information
//       capital: capital,
//       region: region,
//       subregion: subregion,
//       continent: continent,

//       // Add geographic coordinates
//       latitude: latitude,
//       longitude: longitude,
//       latlng: latlng,

//       // Add area and population
//       area: area, // in km²
//       population: population,

//       // Add calling codes
//       countryCallingCodes:
//         matchedCountry?.countryCallingCodes ||
//         (worldCountry?.idd
//           ? [
//               `+${worldCountry.idd.root}${(worldCountry.idd.suffixes || [''])[0]}`,
//             ]
//           : []),

//       // Add IOC code
//       ioc: matchedCountry?.ioc || worldCountry?.cioc || '',

//       // Add neighboring countries
//       borders: borders,

//       // Add timezone information
//       timezones: timezones,

//       // Add internet TLD
//       tld: worldCountry?.tld || [],

//       // Add UN membership
//       unMember: worldCountry?.unMember || false,

//       // Add independent status
//       independent: worldCountry?.independent || null,

//       // Add landlocked status
//       landlocked: worldCountry?.landlocked || false,
//     };
//   } catch (error) {
//     console.error(`Error processing ${country.code}: ${error.message}`);
//     return country; // Return original if processing fails
//   }
// });

// // Write the enhanced data to a new JSON file
// const outputPath = path.join(__dirname, 'enhanceded-countries.json');
// fs.writeFileSync(outputPath, JSON.stringify(enhancedCountries, null, 2));

// console.log(`Enhanced data written to ${outputPath}`);
// console.log(`Successfully processed ${enhancedCountries.length} countries`);

// // Print sample of enhanced data
// console.log('\nSample enhanced country data:');
// console.log(JSON.stringify(enhancedCountries[0], null, 2));
// const fs = require('fs');
// const path = require('path');

// // Import all the packages for comprehensive data
// const {
//   countries: countryDataList,
//   currencies: currencyDataList,
// } = require('country-data');
// const countriesList = require('countries-list');
// const world = require('world-countries'); // More comprehensive data
// const iso = require('iso-3166-1'); // ISO codes
// const countryFlag = require('country-flag-emoji'); // Better emoji support

// // Optional: You might also want these packages
// // const countryCapitals = require('country-capitals'); // For capitals
// // const countryTimezones = require('countries-and-timezones'); // For timezone data

// // Read your existing countries.json file
// const existingCountriesPath = path.join(__dirname, 'countries.json');
// const existingCountries = require(existingCountriesPath);

// console.log(`Processing ${existingCountries.length} countries...`);

// // Helper function to find country in world-countries by various codes
// const findWorldCountry = (code, name) => {
//   return world.find(
//     (c) =>
//       c.cca2 === code ||
//       c.cca3 === code ||
//       c.name.common.toLowerCase() === name.toLowerCase() ||
//       c.name.official.toLowerCase() === name.toLowerCase(),
//   );
// };

// // Helper function to get continent from region
// const getContinent = (region) => {
//   const continentMap = {
//     Africa: 'Africa',
//     Americas: 'America',
//     Asia: 'Asia',
//     Europe: 'Europe',
//     Oceania: 'Oceania',
//     Antarctic: 'Antarctica',
//   };
//   return continentMap[region] || region;
// };

// // Helper function to check if a country is in Africa
// const isAfricanCountry = (countryCode, countryName) => {
//   // Check in world-countries first (most reliable)
//   const worldCountry = findWorldCountry(countryCode, countryName);
//   if (worldCountry) {
//     return worldCountry.region === 'Africa';
//   }

//   // Fallback to countries-list
//   const countryListInfo = countriesList.countries[countryCode];
//   if (countryListInfo) {
//     return countryListInfo.region === 'Africa';
//   }

//   // Fallback to country-data
//   const matchedCountry = countryDataList.all.find(
//     (c) => c.alpha2 === countryCode,
//   );
//   if (matchedCountry) {
//     return matchedCountry.region === 'Africa';
//   }

//   return false;
// };

// // Filter for African countries first
// const africanCountries = existingCountries.filter((country) =>
//   isAfricanCountry(country.code, country.name),
// );

// console.log(
//   `Found ${africanCountries.length} African countries out of ${existingCountries.length} total countries`,
// );

// // Enhance African countries data
// const enhancedAfricanCountries = africanCountries.map((country) => {
//   try {
//     // Find country in various sources
//     const matchedCountry = countryDataList.all.find(
//       (c) => c.alpha2 === country.code,
//     );

//     const countryListInfo = countriesList.countries[country.code];
//     const worldCountry = findWorldCountry(country.code, country.name);
//     const isoInfo = iso.whereAlpha2(country.code);

//     if (!matchedCountry && !worldCountry) {
//       console.log(`No match found for ${country.code} (${country.name})`);
//       return country;
//     }

//     // Get currency information
//     const currencyCodes =
//       matchedCountry?.currencies ||
//       (worldCountry?.currencies ? Object.keys(worldCountry.currencies) : []);

//     let primaryCurrency = null;
//     let currencySymbol = '';

//     if (currencyCodes.length > 0) {
//       primaryCurrency = currencyDataList.all.find(
//         (c) => c.code === currencyCodes[0],
//       );

//       // Try to get symbol from world-countries if not in currency data
//       if (!primaryCurrency?.symbol && worldCountry?.currencies) {
//         const worldCurrency = worldCountry.currencies[currencyCodes[0]];
//         currencySymbol = worldCurrency?.symbol || '';
//       } else {
//         currencySymbol = primaryCurrency?.symbol || '';
//       }
//     }

//     // Get languages - prioritize world-countries for better data
//     let languages = [];
//     if (worldCountry?.languages) {
//       languages = Object.values(worldCountry.languages);
//     } else if (matchedCountry?.languages) {
//       languages = matchedCountry.languages;
//     }

//     // Get capitals - world-countries has the most reliable capital data
//     let capital = '';
//     if (worldCountry?.capital && worldCountry.capital.length > 0) {
//       capital = worldCountry.capital[0]; // Primary capital
//     }

//     // Get comprehensive region data
//     let region = '';
//     let subregion = '';
//     let continent = '';

//     if (worldCountry) {
//       region = worldCountry.region || '';
//       subregion = worldCountry.subregion || '';
//       continent = getContinent(worldCountry.region);
//     } else if (countryListInfo) {
//       region = countryListInfo.region || '';
//       subregion = countryListInfo.subregion || '';
//       continent = getContinent(countryListInfo.region);
//     }

//     // Get geographic data
//     const latlng = worldCountry?.latlng || [];
//     const latitude = latlng[0] || null;
//     const longitude = latlng[1] || null;
//     const area = worldCountry?.area || null;

//     // Get population (if available)
//     const population = worldCountry?.population || null;

//     // Get borders (filter to only include African neighbors for cleaner data)
//     const allBorders = worldCountry?.borders || [];
//     const africanBorders = allBorders.filter((borderCode) => {
//       const borderCountry = world.find((c) => c.cca3 === borderCode);
//       return borderCountry && borderCountry.region === 'Africa';
//     });

//     // Get timezones
//     const timezones = worldCountry?.timezones || [];

//     // Get flag emoji (with fallback)
//     let flagEmoji = country.emoji;
//     try {
//       const flagEmojiAlt = countryFlag.get(country.code);
//       if (flagEmojiAlt && flagEmojiAlt.emoji) {
//         flagEmoji = flagEmojiAlt.emoji;
//       }
//     } catch (e) {
//       // Keep original emoji if flag package fails
//     }

//     // Get native names
//     let nativeName = '';
//     if (worldCountry?.name?.nativeName) {
//       // Get the first native name available
//       const nativeNames = Object.values(worldCountry.name.nativeName);
//       if (nativeNames.length > 0) {
//         nativeName = nativeNames[0].common || nativeNames[0].official || '';
//       }
//     }

//     // Return enhanced country object
//     return {
//       ...country, // Keep existing fields (code, name, emoji)

//       // Update emoji if we found a better one
//       emoji: flagEmoji,

//       // Add ISO codes
//       alpha2: matchedCountry?.alpha2 || worldCountry?.cca2 || country.code,
//       alpha3:
//         matchedCountry?.alpha3 || worldCountry?.cca3 || isoInfo?.alpha3 || '',
//       numeric: isoInfo?.numeric || worldCountry?.ccn3 || '',

//       // Add status
//       status: matchedCountry?.status || (worldCountry ? 'assigned' : 'unknown'),

//       // Add names
//       officialName: worldCountry?.name?.official || '',
//       nativeName: nativeName,

//       // Add currency information
//       currencies: currencyCodes,
//       currencyName: primaryCurrency?.name || '',
//       currency: primaryCurrency?.code || currencyCodes[0] || '',
//       currencySymbol: currencySymbol,

//       // Add languages (as array of language names)
//       languages: languages,

//       // Add geographic and political information
//       capital: capital,
//       region: region,
//       subregion: subregion,
//       continent: continent,

//       // Add geographic coordinates
//       latitude: latitude,
//       longitude: longitude,
//       latlng: latlng,

//       // Add area and population
//       area: area, // in km²
//       population: population,

//       // Add calling codes
//       countryCallingCodes:
//         matchedCountry?.countryCallingCodes ||
//         (worldCountry?.idd
//           ? [
//               `+${worldCountry.idd.root}${(worldCountry.idd.suffixes || [''])[0]}`,
//             ]
//           : []),

//       // Add IOC code
//       ioc: matchedCountry?.ioc || worldCountry?.cioc || '',

//       // Add neighboring African countries only
//       borders: africanBorders,

//       // Add timezone information
//       timezones: timezones,

//       // Add internet TLD
//       tld: worldCountry?.tld || [],

//       // Add UN membership
//       unMember: worldCountry?.unMember || false,

//       // Add independent status
//       independent: worldCountry?.independent || null,

//       // Add landlocked status
//       landlocked: worldCountry?.landlocked || false,
//     };
//   } catch (error) {
//     console.error(`Error processing ${country.code}: ${error.message}`);
//     return country; // Return original if processing fails
//   }
// });

// // Write the enhanced African countries data to a new JSON file
// const outputPath = path.join(__dirname, 'enhanced-african-countries.json');
// fs.writeFileSync(outputPath, JSON.stringify(enhancedAfricanCountries, null, 2));

// console.log(`Enhanced African countries data written to ${outputPath}`);
// console.log(
//   `Successfully processed ${enhancedAfricanCountries.length} African countries`,
// );

// // Print list of processed African countries
// console.log('\nProcessed African countries:');
// enhancedAfricanCountries.forEach((country, index) => {
//   console.log(
//     `${index + 1}. ${country.name} (${country.code}) - ${country.subregion}`,
//   );
// });

// // Print sample of enhanced data
// console.log('\nSample enhanced African country data:');
// console.log(JSON.stringify(enhancedAfricanCountries[0], null, 2));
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

// Additional packages for more comprehensive data
const countryRegionData = require('country-region-data');
const i18nCountries = require('i18n-iso-countries');
const countryStateCity = require('country-state-city');

// Register locale for i18n package (for multi-language support)
i18nCountries.registerLocale(require('i18n-iso-countries/langs/en.json'));
i18nCountries.registerLocale(require('i18n-iso-countries/langs/fr.json')); // French for many African countries
i18nCountries.registerLocale(require('i18n-iso-countries/langs/ar.json')); // Arabic for North African countries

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

// Helper function to check if a country is in Africa
const isAfricanCountry = (countryCode, countryName) => {
  // Check in world-countries first (most reliable)
  const worldCountry = findWorldCountry(countryCode, countryName);
  if (worldCountry) {
    return worldCountry.region === 'Africa';
  }

  // Fallback to countries-list
  const countryListInfo = countriesList.countries[countryCode];
  if (countryListInfo) {
    return countryListInfo.region === 'Africa';
  }

  // Fallback to country-data
  const matchedCountry = countryDataList.all.find(
    (c) => c.alpha2 === countryCode,
  );
  if (matchedCountry) {
    return matchedCountry.region === 'Africa';
  }

  return false;
};

// Filter for African countries first
const africanCountries = existingCountries.filter((country) =>
  isAfricanCountry(country.code, country.name),
);

console.log(
  `Found ${africanCountries.length} African countries out of ${existingCountries.length} total countries`,
);

// Enhance African countries data
const enhancedAfricanCountries = africanCountries.map((country) => {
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

    // Get borders (filter to only include African neighbors for cleaner data)
    const allBorders = worldCountry?.borders || [];
    const africanBorders = allBorders.filter((borderCode) => {
      const borderCountry = world.find((c) => c.cca3 === borderCode);
      return borderCountry && borderCountry.region === 'Africa';
    });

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

    // Get comprehensive region/state data for the country
    let regions = [];
    let states = [];
    try {
      // Get regions from country-region-data
      const regionData = countryRegionData.find(
        (c) => c.countryShortCode === country.code,
      );
      if (regionData && regionData.regions) {
        regions = regionData.regions.map((r) => ({
          name: r.name,
          shortCode: r.shortCode,
        }));
      }

      // Get states/provinces from country-state-city
      const stateData = countryStateCity.State.getStatesOfCountry(country.code);
      if (stateData && stateData.length > 0) {
        states = stateData.map((s) => ({
          name: s.name,
          isoCode: s.isoCode,
          latitude: s.latitude,
          longitude: s.longitude,
        }));
      }
    } catch (error) {
      console.log(
        `Could not get region/state data for ${country.code}: ${error.message}`,
      );
    }

    // Get country names in multiple languages (useful for African countries)
    let countryNames = {};
    try {
      countryNames = {
        en: i18nCountries.getName(country.code, 'en') || country.name,
        fr: i18nCountries.getName(country.code, 'fr') || '', // French
        ar: i18nCountries.getName(country.code, 'ar') || '', // Arabic
        native: nativeName,
      };
    } catch (error) {
      countryNames = {
        en: country.name,
        fr: '',
        ar: '',
        native: nativeName,
      };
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

      // Add names in multiple languages
      countryNames: countryNames,

      // Add regional subdivision data
      regions: regions, // Administrative regions within the country
      states: states, // States/provinces with coordinates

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

      // Add neighboring African countries only
      borders: africanBorders,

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

// Write the enhanced African countries data to a new JSON file
const outputPath = path.join(__dirname, 'enhanced-african-countries.json');
fs.writeFileSync(outputPath, JSON.stringify(enhancedAfricanCountries, null, 2));

console.log(`Enhanced African countries data written to ${outputPath}`);
console.log(
  `Successfully processed ${enhancedAfricanCountries.length} African countries`,
);

// Print list of processed African countries
console.log('\nProcessed African countries:');
enhancedAfricanCountries.forEach((country, index) => {
  console.log(
    `${index + 1}. ${country.name} (${country.code}) - ${country.subregion}`,
  );
});

// Print sample of enhanced data
console.log('\nSample enhanced African country data:');
console.log(JSON.stringify(enhancedAfricanCountries[0], null, 2));
