const fs = require('fs');
const path = require('path');

// Import both packages for the best of both worlds
const {
  countries: countryDataList,
  currencies: currencyDataList,
} = require('country-data');
const countriesList = require('countries-list');

// Read your existing countries.json file
const existingCountriesPath = path.join(__dirname, 'countries.json');
const existingCountries = require(existingCountriesPath);

console.log(`Processing ${existingCountries.length} countries...`);

// Enhance your existing data
const enhancedCountries = existingCountries.map((country) => {
  // Find country in country-data by alpha-2 code
  const matchedCountry = countryDataList.all.find(
    (c) => c.alpha2 === country.code,
  );

  // Find country in countries-list for region info
  const countryListInfo = countriesList.countries[country.code];

  if (!matchedCountry) {
    console.log(`No match found for ${country.code} (${country.name})`);
    return country;
  }

  // Get the currency codes
  const currencyCodes = matchedCountry.currencies || [];

  // Get primary currency info (if available)
  let primaryCurrency = null;
  if (currencyCodes.length > 0) {
    primaryCurrency = currencyDataList.all.find(
      (c) => c.code === currencyCodes[0],
    );
  }

  // Return enhanced country object with all requested fields
  return {
    ...country, // Keep existing fields (code, name, emoji)

    // Add ISO codes
    alpha2: matchedCountry.alpha2,
    alpha3: matchedCountry.alpha3,

    // Add status
    status: matchedCountry.status,

    // Add currency information
    currencies: currencyCodes,
    currencyName: primaryCurrency ? primaryCurrency.name : '',
    currency: primaryCurrency ? primaryCurrency.code : '',
    currencySymbol: primaryCurrency ? primaryCurrency.symbol || '' : '',

    // Add languages
    languages: matchedCountry.languages || [],

    // Add region information from countries-list (better region data)
    region: countryListInfo
      ? countryListInfo.region
      : matchedCountry.region || '',
    subregion: countryListInfo
      ? countryListInfo.subregion
      : matchedCountry.subregion || '',

    // Add calling codes
    countryCallingCodes: matchedCountry.countryCallingCodes || [],

    // Add IOC code
    ioc: matchedCountry.ioc || '',
  };
});

// Write the enhanced data to a new JSON file
const outputPath = path.join(__dirname, 'enhanced-countries.json');
fs.writeFileSync(outputPath, JSON.stringify(enhancedCountries, null, 2));

console.log(`Enhanced data written to ${outputPath}`);
console.log(`Successfully processed ${enhancedCountries.length} countries`);
