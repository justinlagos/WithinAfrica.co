// scripts/generate-flags.js
// Run with: node scripts/generate-flags.js

const fs = require('fs');
const path = require('path');
const https = require('https');

// Import your existing African countries data
// Adjust the path based on your project structure
const existingCountriesPath = path.join(
  __dirname,
  'enhanced-african-countries.json',
);
const africanCountries = require(existingCountriesPath);

async function downloadFlag(countryCode, countryName) {
  return new Promise((resolve, reject) => {
    const flagsDir = path.join(process.cwd(), 'assets/flags');

    // Create directory if it doesn't exist
    if (!fs.existsSync(flagsDir)) {
      fs.mkdirSync(flagsDir, { recursive: true });
    }

    const flagPath = path.join(flagsDir, `${countryCode.toLowerCase()}.png`);

    // Skip if already exists
    if (fs.existsSync(flagPath)) {
      console.log(`⏭️  ${countryName} flag already exists`);
      resolve();
      return;
    }

    // Use multiple flag sources for reliability
    const flagSources = [
      `https://flagcdn.com/w160/${countryCode.toLowerCase()}.png`,
      `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`,
      `https://restcountries.com/data/${countryCode.toLowerCase()}.png`,
    ];

    const tryDownload = (sourceIndex = 0) => {
      if (sourceIndex >= flagSources.length) {
        console.log(`❌ All sources failed for ${countryName}`);
        reject(new Error('All sources failed'));
        return;
      }

      const url = flagSources[sourceIndex];
      console.log(`📡 Trying ${url} for ${countryName}...`);

      https
        .get(url, (response) => {
          if (response.statusCode === 200) {
            const file = fs.createWriteStream(flagPath);
            response.pipe(file);

            file.on('finish', () => {
              file.close();
              console.log(
                `✅ Downloaded ${countryName} flag (${countryCode.toUpperCase()})`,
              );
              resolve();
            });

            file.on('error', (err) => {
              fs.unlinkSync(flagPath); // Delete incomplete file
              console.log(
                `💾 File write error for ${countryName}, trying next source...`,
              );
              tryDownload(sourceIndex + 1);
            });
          } else {
            console.log(
              `🌐 HTTP ${response.statusCode} for ${countryName}, trying next source...`,
            );
            tryDownload(sourceIndex + 1);
          }
        })
        .on('error', (err) => {
          console.log(
            `🚫 Network error for ${countryName}: ${err.message}, trying next source...`,
          );
          tryDownload(sourceIndex + 1);
        });
    };

    tryDownload();
  });
}

async function generateAllFlags() {
  console.log('🏁 WithinAfrica Flag Generator Started...');
  console.log(
    `📊 Found ${africanCountries.length} African countries to process`,
  );

  const flagsDir = path.join(process.cwd(), 'assets/flags');

  // Create flags directory
  if (!fs.existsSync(flagsDir)) {
    fs.mkdirSync(flagsDir, { recursive: true });
    console.log(`📁 Created directory: ${flagsDir}`);
  }

  let successCount = 0;
  let failCount = 0;
  let skippedCount = 0;

  for (const [index, country] of africanCountries.entries()) {
    const countryCode = country.alpha2 || country.code; // Use alpha2 first, fallback to code
    const countryName = country.name;

    console.log(
      `\n[${index + 1}/${africanCountries.length}] Processing ${countryName}...`,
    );

    try {
      const flagPath = path.join(flagsDir, `${countryCode.toLowerCase()}.png`);

      if (fs.existsSync(flagPath)) {
        console.log(`⏭️  ${countryName} already exists, skipping...`);
        skippedCount++;
        continue;
      }

      await downloadFlag(countryCode, countryName);
      successCount++;

      // Be respectful to the APIs
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (error) {
      console.log(`❌ Failed to download ${countryName}: ${error.message}`);
      failCount++;
    }
  }

  // Generate summary report
  console.log('\n' + '='.repeat(50));
  console.log('🎉 FLAG GENERATION COMPLETE!');
  console.log('='.repeat(50));
  console.log(`✅ Successfully downloaded: ${successCount} flags`);
  console.log(`⏭️  Already existed: ${skippedCount} flags`);
  console.log(`❌ Failed downloads: ${failCount} flags`);
  console.log(`📁 Flags saved to: ${flagsDir}`);

  // List downloaded files
  const files = fs
    .readdirSync(flagsDir)
    .filter((file) => file.endsWith('.png'));
  console.log(`\n📋 Total flag files: ${files.length}`);

  if (files.length > 0) {
    console.log('\n🏳️  Available flags:');
    files.sort().forEach((file) => {
      const code = file.replace('.png', '').toUpperCase();
      const country = africanCountries.find(
        (c) => (c.alpha2 || c.code).toLowerCase() === file.replace('.png', ''),
      );
      console.log(`   ${code} - ${country ? country.name : 'Unknown'}`);
    });
  }

  // Check for missing flags
  const missingFlags = africanCountries.filter((country) => {
    const code = (country.alpha2 || country.code).toLowerCase();
    return !fs.existsSync(path.join(flagsDir, `${code}.png`));
  });

  if (missingFlags.length > 0) {
    console.log(`\n⚠️  Missing flags for ${missingFlags.length} countries:`);
    missingFlags.forEach((country) => {
      console.log(
        `   ${(country.alpha2 || country.code).toUpperCase()} - ${country.name}`,
      );
    });
  }

  console.log('\n💡 Next steps:');
  console.log('   1. Add your withinafrica-logo.png to assets/images/');
  console.log('   2. Update your ToolkitService with the new flag code');
  console.log('   3. Test PDF generation with real flags!');
}

// Utility function to download specific flags
async function downloadSpecificFlags(countryCodes) {
  console.log(`🎯 Downloading specific flags: ${countryCodes.join(', ')}`);

  for (const code of countryCodes) {
    const country = africanCountries.find(
      (c) => (c.alpha2 || c.code).toLowerCase() === code.toLowerCase(),
    );

    if (country) {
      try {
        await downloadFlag(code, country.name);
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (error) {
        console.log(`Failed ${code}: ${error.message}`);
      }
    } else {
      console.log(
        `❌ Country code ${code} not found in African countries list`,
      );
    }
  }
}

// Command line interface
const args = process.argv.slice(2);

if (args.length > 0) {
  // Download specific flags: node generate-flags.js ke ng za gh
  downloadSpecificFlags(args).catch(console.error);
} else {
  // Download all flags: node generate-flags.js
  generateAllFlags().catch(console.error);
}

module.exports = { generateAllFlags, downloadSpecificFlags };
