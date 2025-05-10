import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { plainToInstance, serialize } from 'class-transformer';
import { validateOrReject } from 'class-validator';

const handleDbErrors = (err) => {
  //foreign key voiation error
  if (err.number === 547) {
    // Handle foreign key violation error here
    throw new BadRequestException('Invalid Foreign Key');
  }
  //duplicate value
  else if (err.number === 2627 || err.number === 2601) {
    throw new BadRequestException('DB duplicate error value already exists');
  }
  // Handle unique constraint violation error here
  else if (err.number === 2627) {
    throw new BadRequestException('Unique constraint violation');
  }
  // Handle not null constraint violation error here
  else if (err.number === 515) {
    throw new BadRequestException('Not null constraint violation');
  }
  // Handle check constraint violation error here
  // Handle other database errors here
  else if (err.number === 0) {
    throw new BadRequestException('Database connection error');
  }
  // Handle other database errors here
  else if (err.number === 50000) {
    throw new BadRequestException('Database error');
  }
};

export const handleErrorCatch = (err) => {
  console.log(err);
  const logger = new Logger();
  logger.error(err);
  // console.log(err)
  handleDbErrors(err);

  if (
    err.status === HttpStatus.NOT_FOUND ||
    err.status === HttpStatus.BAD_REQUEST ||
    err.status === HttpStatus.UNAUTHORIZED ||
    err.status === HttpStatus.FORBIDDEN ||
    err.status === HttpStatus.CONFLICT
  ) {
    throw new HttpException(
      {
        status: err.status,
        message: err.response.message || err.response.error,
        error: err.response.error,
      },
      err.status,
    );
  }

  const message = err.message;

  throw new HttpException(
    {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      error: `An error occured with the message: ${err.message}`,
      message: message,
      errorType: 'Internal server error',
    },
    HttpStatus.INTERNAL_SERVER_ERROR,
  );
};

export const decodeBase64Image = (
  base64String: string,
): { buffer: Buffer; mimetype: string } => {
  const matches = base64String.match(/^data:(.+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    throw new Error('Invalid base64 string');
  }

  const mimetype = matches[1];
  const buffer = Buffer.from(matches[2], 'base64');

  return { buffer, mimetype };
};

export const convertToHighestCurrencyDenomination = (
  amount: number,
): number => {
  return amount / 100;
};

export const convertToLowestCurrencyDenomination = (amount: number): number => {
  return amount * 100;
};

export const generateOTP = (): string => {
  return Math.floor(10000 + Math.random() * 90000).toString();
};
export const generateRandomString = (length: number): string => {
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

export const generateRandomNumber = (length: number): string => {
  const characters = '0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

// export const valdateJson = (jsonString: string): boolean => {
//   try {
//     JSON.parse(jsonString);
//     return true;
//   } catch (e) {
//     return false;
//   }
// };

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhoneNumber = (phoneNumber: string): boolean => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phoneNumber);
};

export const isValidUrl = (url: string): boolean => {
  const urlRegex =
    /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d{1,5})?(\/.*)?$/;
  return urlRegex.test(url);
};

export const isValidDate = (dateString: string): boolean => {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  return dateRegex.test(dateString);
};

export const isValidTime = (timeString: string): boolean => {
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  return timeRegex.test(timeString);
};

export const isValidDateTime = (dateTimeString: string): boolean => {
  const dateTimeRegex =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})?$/;
  return dateTimeRegex.test(dateTimeString);
};

export const serializeObject = (object: any): string => {
  return serialize(object);
};
export async function validateDto<T>(
  DtoClass: new () => T,
  obj: any,
): Promise<T> {
  const dto = plainToInstance(DtoClass, obj);
  await validateOrReject(dto as any);
  return dto;
}
const regionMap: Record<string, string> = {
  // AFRICA
  NG: 'Africa', // Nigeria
  GH: 'Africa', // Ghana
  ZA: 'Africa', // South Africa
  KE: 'Africa', // Kenya
  CI: 'Africa', // Côte d'Ivoire (Ivory Coast)
  MA: 'Africa', // Morocco
  EG: 'Africa', // Egypt
  DZ: 'Africa', // Algeria
  TN: 'Africa', // Tunisia
  SN: 'Africa', // Senegal
  CM: 'Africa', // Cameroon
  UG: 'Africa', // Uganda
  TZ: 'Africa', // Tanzania
  ET: 'Africa', // Ethiopia
  RW: 'Africa', // Rwanda
  LY: 'Africa', // Libya
  MU: 'Africa', // Mauritius
  MZ: 'Africa', // Mozambique
  NA: 'Africa', // Namibia
  ZW: 'Africa', // Zimbabwe
  AO: 'Africa', // Angola
  BW: 'Africa', // Botswana
  BJ: 'Africa', // Benin
  BF: 'Africa', // Burkina Faso
  BI: 'Africa', // Burundi
  CV: 'Africa', // Cape Verde
  CF: 'Africa', // Central African Republic
  TD: 'Africa', // Chad
  KM: 'Africa', // Comoros
  CD: 'Africa', // Democratic Republic of the Congo
  DJ: 'Africa', // Djibouti
  GQ: 'Africa', // Equatorial Guinea
  ER: 'Africa', // Eritrea
  SZ: 'Africa', // Eswatini (formerly Swaziland)
  GA: 'Africa', // Gabon
  GM: 'Africa', // Gambia
  GN: 'Africa', // Guinea
  GW: 'Africa', // Guinea-Bissau
  LS: 'Africa', // Lesotho
  LR: 'Africa', // Liberia
  MG: 'Africa', // Madagascar
  MW: 'Africa', // Malawi
  ML: 'Africa', // Mali
  MR: 'Africa', // Mauritania
  NE: 'Africa', // Niger
  CG: 'Africa', // Republic of the Congo
  RE: 'Africa', // Réunion
  ST: 'Africa', // São Tomé and Príncipe
  SC: 'Africa', // Seychelles
  SL: 'Africa', // Sierra Leone
  SO: 'Africa', // Somalia
  SS: 'Africa', // South Sudan
  SD: 'Africa', // Sudan
  TG: 'Africa', // Togo
  ZM: 'Africa', // Zambia

  // EUROPE
  FR: 'Europe', // France
  DE: 'Europe', // Germany
  IT: 'Europe', // Italy
  ES: 'Europe', // Spain
  NL: 'Europe', // Netherlands
  GB: 'Europe', // United Kingdom
  UK: 'Europe', // United Kingdom (alternate code)
  IE: 'Europe', // Ireland
  BE: 'Europe', // Belgium
  SE: 'Europe', // Sweden
  NO: 'Europe', // Norway
  DK: 'Europe', // Denmark
  FI: 'Europe', // Finland
  PT: 'Europe', // Portugal
  AT: 'Europe', // Austria
  CH: 'Europe', // Switzerland
  PL: 'Europe', // Poland
  CZ: 'Europe', // Czech Republic
  GR: 'Europe', // Greece
  HU: 'Europe', // Hungary
  RO: 'Europe', // Romania
  BG: 'Europe', // Bulgaria
  HR: 'Europe', // Croatia
  RS: 'Europe', // Serbia
  SK: 'Europe', // Slovakia
  SI: 'Europe', // Slovenia
  LT: 'Europe', // Lithuania
  LV: 'Europe', // Latvia
  EE: 'Europe', // Estonia
  CY: 'Europe', // Cyprus
  LU: 'Europe', // Luxembourg
  MT: 'Europe', // Malta
  IS: 'Europe', // Iceland
  AL: 'Europe', // Albania
  BA: 'Europe', // Bosnia and Herzegovina
  MC: 'Europe', // Monaco
  ME: 'Europe', // Montenegro
  MK: 'Europe', // North Macedonia
  SM: 'Europe', // San Marino
  UA: 'Europe', // Ukraine
  VA: 'Europe', // Vatican City
  BY: 'Europe', // Belarus
  MD: 'Europe', // Moldova
  LI: 'Europe', // Liechtenstein
  AD: 'Europe', // Andorra

  // ASIA
  CN: 'Asia', // China
  IN: 'Asia', // India
  JP: 'Asia', // Japan
  AE: 'Asia', // United Arab Emirates
  SG: 'Asia', // Singapore
  KR: 'Asia', // South Korea
  MY: 'Asia', // Malaysia
  ID: 'Asia', // Indonesia
  TH: 'Asia', // Thailand
  VN: 'Asia', // Vietnam
  PH: 'Asia', // Philippines
  PK: 'Asia', // Pakistan
  SA: 'Asia', // Saudi Arabia
  IL: 'Asia', // Israel
  HK: 'Asia', // Hong Kong
  TR: 'Asia', // Turkey
  IQ: 'Asia', // Iraq
  IR: 'Asia', // Iran
  JO: 'Asia', // Jordan
  KZ: 'Asia', // Kazakhstan
  KW: 'Asia', // Kuwait
  LB: 'Asia', // Lebanon
  OM: 'Asia', // Oman
  QA: 'Asia', // Qatar
  SY: 'Asia', // Syria
  TW: 'Asia', // Taiwan
  BD: 'Asia', // Bangladesh
  BH: 'Asia', // Bahrain
  BN: 'Asia', // Brunei
  BT: 'Asia', // Bhutan
  KH: 'Asia', // Cambodia
  KG: 'Asia', // Kyrgyzstan
  LA: 'Asia', // Laos
  MV: 'Asia', // Maldives
  MN: 'Asia', // Mongolia
  MM: 'Asia', // Myanmar (Burma)
  NP: 'Asia', // Nepal
  PS: 'Asia', // Palestine
  TJ: 'Asia', // Tajikistan
  TM: 'Asia', // Turkmenistan
  UZ: 'Asia', // Uzbekistan
  YE: 'Asia', // Yemen
  AM: 'Asia', // Armenia
  AZ: 'Asia', // Azerbaijan
  GE: 'Asia', // Georgia
  LK: 'Asia', // Sri Lanka
  TL: 'Asia', // Timor-Leste (East Timor)

  // NORTH AMERICA
  US: 'North America', // United States
  CA: 'North America', // Canada
  MX: 'North America', // Mexico
  CR: 'North America', // Costa Rica
  CU: 'North America', // Cuba
  DO: 'North America', // Dominican Republic
  SV: 'North America', // El Salvador
  GT: 'North America', // Guatemala
  HT: 'North America', // Haiti
  HN: 'North America', // Honduras
  JM: 'North America', // Jamaica
  NI: 'North America', // Nicaragua
  PA: 'North America', // Panama
  PR: 'North America', // Puerto Rico
  BS: 'North America', // Bahamas
  BB: 'North America', // Barbados
  BZ: 'North America', // Belize
  AG: 'North America', // Antigua and Barbuda
  DM: 'North America', // Dominica
  GD: 'North America', // Grenada
  KN: 'North America', // Saint Kitts and Nevis
  LC: 'North America', // Saint Lucia
  VC: 'North America', // Saint Vincent and the Grenadines
  TT: 'North America', // Trinidad and Tobago

  // SOUTH AMERICA
  BR: 'South America', // Brazil
  AR: 'South America', // Argentina
  CO: 'South America', // Colombia
  CL: 'South America', // Chile
  PE: 'South America', // Peru
  VE: 'South America', // Venezuela
  EC: 'South America', // Ecuador
  BO: 'South America', // Bolivia
  PY: 'South America', // Paraguay
  UY: 'South America', // Uruguay
  GY: 'South America', // Guyana
  SR: 'South America', // Suriname
  GF: 'South America', // French Guiana
  FK: 'South America', // Falkland Islands

  // OCEANIA
  AU: 'Oceania', // Australia
  NZ: 'Oceania', // New Zealand
  FJ: 'Oceania', // Fiji
  PG: 'Oceania', // Papua New Guinea
  SB: 'Oceania', // Solomon Islands
  VU: 'Oceania', // Vanuatu
  KI: 'Oceania', // Kiribati
  MH: 'Oceania', // Marshall Islands
  FM: 'Oceania', // Micronesia
  NR: 'Oceania', // Nauru
  PW: 'Oceania', // Palau
  WS: 'Oceania', // Samoa
  TO: 'Oceania', // Tonga
  TV: 'Oceania', // Tuvalu
  NC: 'Oceania', // New Caledonia
  PF: 'Oceania', // French Polynesia

  // ANTARCTICA
  AQ: 'Antarctica', // Antarctica

  // FALLBACK
  DEFAULT: 'Unknown',
};

export const getRegionFromCountryCode = (code: string): string => {
  return regionMap[code.toUpperCase()] || regionMap.DEFAULT;
};
