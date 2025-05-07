import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { serialize } from 'class-transformer';
import { plainToInstance } from 'class-transformer';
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
  NG: 'Africa', GH: 'Africa', ZA: 'Africa', KE: 'Africa', CI: 'Africa', MA: 'Africa',

  // EUROPE
  FR: 'Europe', DE: 'Europe', IT: 'Europe', ES: 'Europe', NL: 'Europe',

  // ASIA
  CN: 'Asia', IN: 'Asia', JP: 'Asia', AE: 'Asia', SG: 'Asia',

  // NORTH AMERICA
  US: 'North America', CA: 'North America', MX: 'North America',

  // SOUTH AMERICA
  BR: 'South America', AR: 'South America', CO: 'South America',

  // OCEANIA
  AU: 'Oceania', NZ: 'Oceania',

  // FALLBACK
  DEFAULT: 'Unknown',
};

export const getRegionFromCountryCode = (code: string): string => {
  return regionMap[code.toUpperCase()] || regionMap.DEFAULT;
};
