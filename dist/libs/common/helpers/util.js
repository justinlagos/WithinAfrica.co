"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.travelMetaMap = exports.countryMetaMap = exports.countryToCurrencyMap = exports.getRegionFromCountryCode = exports.serializeObject = exports.isValidDateTime = exports.isValidTime = exports.isValidDate = exports.isValidUrl = exports.isValidPhoneNumber = exports.isValidEmail = exports.generateRandomNumber = exports.generateRandomString = exports.generateOTP = exports.convertToLowestCurrencyDenomination = exports.convertToHighestCurrencyDenomination = exports.decodeBase64Image = exports.handleErrorCatch = void 0;
exports.validateDto = validateDto;
exports.getTravelMeta = getTravelMeta;
exports.resolveCountryCode = resolveCountryCode;
exports.generateExcerpt = generateExcerpt;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const countries_1 = require("../countries/countries");
const african_countries_1 = require("../countries/african-countries");
const SQL_ERROR_CODES = {
    FOREIGN_KEY_VIOLATION: 547,
    UNIQUE_CONSTRAINT: 2627,
    DUPLICATE_KEY: 2601,
    NOT_NULL_VIOLATION: 515,
    CHECK_CONSTRAINT: 548,
    CONNECTION_ERROR: 0,
    TIMEOUT: -2,
    NETWORK_ERROR: 10060,
    CUSTOM_ERROR: 50000,
    TABLE_NOT_FOUND: 208,
    OBJECT_NOT_FOUND: 3701,
    DATA_TRUNCATION: 8152,
    ARITHMETIC_OVERFLOW: 8115,
    CONVERSION_ERROR: 245,
};
const handleDbErrors = (err) => {
    const logger = new common_1.Logger('DatabaseErrorHandler');
    logger.error(`Database Error: [${err.number}] ${err.message}`);
    const errorHandlingMap = new Map([
        [
            SQL_ERROR_CODES.FOREIGN_KEY_VIOLATION,
            () => {
                const relatedEntity = extractEntityFromErrorMessage(err.message);
                throw new common_1.BadRequestException({
                    message: `Referenced ${relatedEntity || 'entity'} does not exist`,
                    error: 'Foreign Key Violation',
                    code: 'DB_FOREIGN_KEY_VIOLATION',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.UNIQUE_CONSTRAINT,
            () => {
                const field = extractFieldFromErrorMessage(err.message);
                throw new common_1.ConflictException({
                    message: `Duplicate value for ${field || 'field'}`,
                    error: 'Unique Constraint Violation',
                    code: 'DB_UNIQUE_CONSTRAINT',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.DUPLICATE_KEY,
            () => {
                const field = extractFieldFromErrorMessage(err.message);
                throw new common_1.ConflictException({
                    message: `Value already exists for ${field || 'field'}`,
                    error: 'Duplicate Value',
                    code: 'DB_DUPLICATE_KEY',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.NOT_NULL_VIOLATION,
            () => {
                const field = extractFieldFromErrorMessage(err.message);
                throw new common_1.BadRequestException({
                    message: `Required field ${field || ''} cannot be null`,
                    error: 'Not Null Constraint Violation',
                    code: 'DB_NOT_NULL_VIOLATION',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.CHECK_CONSTRAINT,
            () => {
                const constraint = extractConstraintFromErrorMessage(err.message);
                throw new common_1.BadRequestException({
                    message: `Data validation failed for ${constraint || 'check constraint'}`,
                    error: 'Check Constraint Violation',
                    code: 'DB_CHECK_CONSTRAINT',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.CONNECTION_ERROR,
            () => {
                throw new common_1.InternalServerErrorException({
                    message: 'Database connection error',
                    error: 'Connection Error',
                    code: 'DB_CONNECTION_ERROR',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.CUSTOM_ERROR,
            () => {
                throw new common_1.BadRequestException({
                    message: err.message || 'Database error',
                    error: 'Custom Database Error',
                    code: 'DB_CUSTOM_ERROR',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.DATA_TRUNCATION,
            () => {
                const field = extractFieldFromErrorMessage(err.message);
                throw new common_1.BadRequestException({
                    message: `Data too long for field ${field || ''}`,
                    error: 'Data Truncation',
                    code: 'DB_DATA_TRUNCATION',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.ARITHMETIC_OVERFLOW,
            () => {
                throw new common_1.BadRequestException({
                    message: 'Numeric value out of range',
                    error: 'Arithmetic Overflow',
                    code: 'DB_ARITHMETIC_OVERFLOW',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.CONVERSION_ERROR,
            () => {
                throw new common_1.BadRequestException({
                    message: 'Data type conversion error',
                    error: 'Conversion Error',
                    code: 'DB_CONVERSION_ERROR',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.TABLE_NOT_FOUND,
            () => {
                const table = extractObjectFromErrorMessage(err.message);
                throw new common_1.InternalServerErrorException({
                    message: `Table ${table || ''} not found`,
                    error: 'Table Not Found',
                    code: 'DB_TABLE_NOT_FOUND',
                    details: err.message,
                });
            },
        ],
        [
            SQL_ERROR_CODES.OBJECT_NOT_FOUND,
            () => {
                const object = extractObjectFromErrorMessage(err.message);
                throw new common_1.InternalServerErrorException({
                    message: `Database object ${object || ''} not found`,
                    error: 'Object Not Found',
                    code: 'DB_OBJECT_NOT_FOUND',
                    details: err.message,
                });
            },
        ],
    ]);
    if (errorHandlingMap.has(err.number)) {
        return errorHandlingMap.get(err.number)();
    }
    throw new common_1.InternalServerErrorException({
        message: 'An unexpected database error occurred',
        error: 'Database Error',
        code: `DB_ERROR_${err.number || 'UNKNOWN'}`,
        details: err.message,
    });
};
const extractFieldFromErrorMessage = (message) => {
    const columnMatch = message.match(/column\s+['"](.*?)['"]/) ||
        message.match(/Column\s+['"](.*?)['"]/) ||
        message.match(/field\s+['"](.*?)['"]/) ||
        message.match(/key\s+['"](.*?)['"]/);
    return columnMatch ? columnMatch[1] : 'field';
};
const extractEntityFromErrorMessage = (message) => {
    const entityMatch = message.match(/table\s+['"](.*?)['"]/) ||
        message.match(/Table\s+['"](.*?)['"]/) ||
        message.match(/entity\s+['"](.*?)['"]/) ||
        message.match(/constraint\s+["'](FK_[^"']+)["']/);
    if (entityMatch) {
        return entityMatch[1];
    }
    const fkMatch = message.match(/FK_\w+_(\w+)/);
    return fkMatch ? fkMatch[1] : 'entity';
};
const extractConstraintFromErrorMessage = (message) => {
    const constraintMatch = message.match(/constraint\s+['"](.*?)['"]/);
    return constraintMatch ? constraintMatch[1] : 'constraint';
};
const extractObjectFromErrorMessage = (message) => {
    const objectMatch = message.match(/object\s+['"](.*?)['"]/) ||
        message.match(/table\s+['"](.*?)['"]/);
    return objectMatch ? objectMatch[1] : 'database object';
};
const handleErrorCatch = (err) => {
    const logger = new common_1.Logger('ErrorHandler');
    logger.error(err);
    if (err.number !== undefined) {
        return handleDbErrors(err);
    }
    if (err.name === 'QueryFailedError') {
        return handleDbErrors({
            number: mapTypeOrmErrorToSqlCode(err),
            message: err.message,
        });
    }
    if (err instanceof common_1.HttpException) {
        throw err;
    }
    if (err.isAxiosError) {
        const status = err.response?.status || common_1.HttpStatus.BAD_GATEWAY;
        throw new common_1.HttpException({
            status,
            message: `External API error: ${err.response?.data?.message || err.message}`,
            error: 'External Service Error',
            code: 'EXTERNAL_API_ERROR',
            details: {
                url: err.config?.url,
                method: err.config?.method,
                status: err.response?.status,
                data: err.response?.data,
            },
        }, status);
    }
    if (err.code === 'ECONNREFUSED' || err.code === 'ECONNABORTED') {
        throw new common_1.HttpException({
            status: common_1.HttpStatus.SERVICE_UNAVAILABLE,
            message: 'Unable to connect to service',
            error: 'Connection Refused',
            code: err.code,
        }, common_1.HttpStatus.SERVICE_UNAVAILABLE);
    }
    if (err.code === 'ETIMEDOUT') {
        throw new common_1.HttpException({
            status: common_1.HttpStatus.GATEWAY_TIMEOUT,
            message: 'Connection timed out',
            error: 'Timeout Error',
            code: err.code,
        }, common_1.HttpStatus.GATEWAY_TIMEOUT);
    }
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
        throw new common_1.UnauthorizedException({
            message: 'Invalid or expired token',
            error: 'Authentication Error',
            code: 'AUTH_TOKEN_ERROR',
        });
    }
    if (Array.isArray(err.message) && err.message[0]?.constraints) {
        const validationErrors = err.message.map((error) => ({
            field: error.property,
            constraints: error.constraints,
        }));
        throw new common_1.BadRequestException({
            message: 'Validation failed',
            error: 'Validation Error',
            code: 'VALIDATION_ERROR',
            details: validationErrors,
        });
    }
    const defaultErrorStatus = determineAppropriateStatus(err);
    throw new common_1.HttpException({
        status: defaultErrorStatus,
        message: getAppropriateErrorMessage(err),
        error: err.name || 'Internal Error',
        code: 'INTERNAL_ERROR',
        timestamp: new Date().toISOString(),
        path: err.path || undefined,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    }, defaultErrorStatus);
};
exports.handleErrorCatch = handleErrorCatch;
const mapTypeOrmErrorToSqlCode = (err) => {
    if (err.message.includes('duplicate key') ||
        err.message.includes('unique constraint')) {
        return SQL_ERROR_CODES.UNIQUE_CONSTRAINT;
    }
    if (err.message.includes('foreign key constraint')) {
        return SQL_ERROR_CODES.FOREIGN_KEY_VIOLATION;
    }
    if (err.message.includes('not-null constraint')) {
        return SQL_ERROR_CODES.NOT_NULL_VIOLATION;
    }
    if (err.message.includes('check constraint')) {
        return SQL_ERROR_CODES.CHECK_CONSTRAINT;
    }
    return SQL_ERROR_CODES.CUSTOM_ERROR;
};
const determineAppropriateStatus = (err) => {
    const message = (err.message || '').toLowerCase();
    if (message.includes('not found') ||
        message.includes("doesn't exist") ||
        message.includes('does not exist')) {
        return common_1.HttpStatus.NOT_FOUND;
    }
    if (message.includes('forbidden') || message.includes('access denied')) {
        return common_1.HttpStatus.FORBIDDEN;
    }
    if (message.includes('unauthorized') ||
        message.includes('unauthenticated') ||
        message.includes('not logged in')) {
        return common_1.HttpStatus.UNAUTHORIZED;
    }
    if (message.includes('validation') ||
        message.includes('invalid') ||
        message.includes('bad request')) {
        return common_1.HttpStatus.BAD_REQUEST;
    }
    if (message.includes('conflict') || message.includes('duplicate')) {
        return common_1.HttpStatus.CONFLICT;
    }
    if (message.includes('timeout') || message.includes('timed out')) {
        return common_1.HttpStatus.GATEWAY_TIMEOUT;
    }
    return common_1.HttpStatus.INTERNAL_SERVER_ERROR;
};
const getAppropriateErrorMessage = (err) => {
    if (err.message &&
        typeof err.message === 'string' &&
        err.message.length < 200) {
        return err.message;
    }
    if (err.name === 'TypeError') {
        return 'A type error occurred during operation';
    }
    if (err.name === 'ReferenceError') {
        return 'A reference error occurred during operation';
    }
    if (err.name === 'SyntaxError') {
        return 'A syntax error occurred while processing the request';
    }
    return 'An unexpected error occurred';
};
const decodeBase64Image = (base64String) => {
    const matches = base64String.match(/^data:(.+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
        throw new Error('Invalid base64 string');
    }
    const mimetype = matches[1];
    const buffer = Buffer.from(matches[2], 'base64');
    return { buffer, mimetype };
};
exports.decodeBase64Image = decodeBase64Image;
const convertToHighestCurrencyDenomination = (amount) => {
    return amount / 100;
};
exports.convertToHighestCurrencyDenomination = convertToHighestCurrencyDenomination;
const convertToLowestCurrencyDenomination = (amount) => {
    return amount * 100;
};
exports.convertToLowestCurrencyDenomination = convertToLowestCurrencyDenomination;
const generateOTP = () => {
    return Math.floor(10000 + Math.random() * 90000).toString();
};
exports.generateOTP = generateOTP;
const generateRandomString = (length) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
};
exports.generateRandomString = generateRandomString;
const generateRandomNumber = (length) => {
    const characters = '0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
};
exports.generateRandomNumber = generateRandomNumber;
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
exports.isValidEmail = isValidEmail;
const isValidPhoneNumber = (phoneNumber) => {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phoneNumber);
};
exports.isValidPhoneNumber = isValidPhoneNumber;
const isValidUrl = (url) => {
    const urlRegex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d{1,5})?(\/.*)?$/;
    return urlRegex.test(url);
};
exports.isValidUrl = isValidUrl;
const isValidDate = (dateString) => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    return dateRegex.test(dateString);
};
exports.isValidDate = isValidDate;
const isValidTime = (timeString) => {
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    return timeRegex.test(timeString);
};
exports.isValidTime = isValidTime;
const isValidDateTime = (dateTimeString) => {
    const dateTimeRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})?$/;
    return dateTimeRegex.test(dateTimeString);
};
exports.isValidDateTime = isValidDateTime;
const serializeObject = (object) => {
    return (0, class_transformer_1.serialize)(object);
};
exports.serializeObject = serializeObject;
async function validateDto(DtoClass, obj) {
    const dto = (0, class_transformer_1.plainToInstance)(DtoClass, obj);
    await (0, class_validator_1.validateOrReject)(dto);
    return dto;
}
const regionMap = {
    NG: 'Africa',
    GH: 'Africa',
    ZA: 'Africa',
    KE: 'Africa',
    CI: 'Africa',
    MA: 'Africa',
    EG: 'Africa',
    DZ: 'Africa',
    TN: 'Africa',
    SN: 'Africa',
    CM: 'Africa',
    UG: 'Africa',
    TZ: 'Africa',
    ET: 'Africa',
    RW: 'Africa',
    LY: 'Africa',
    MU: 'Africa',
    MZ: 'Africa',
    NA: 'Africa',
    ZW: 'Africa',
    AO: 'Africa',
    BW: 'Africa',
    BJ: 'Africa',
    BF: 'Africa',
    BI: 'Africa',
    CV: 'Africa',
    CF: 'Africa',
    TD: 'Africa',
    KM: 'Africa',
    CD: 'Africa',
    DJ: 'Africa',
    GQ: 'Africa',
    ER: 'Africa',
    SZ: 'Africa',
    GA: 'Africa',
    GM: 'Africa',
    GN: 'Africa',
    GW: 'Africa',
    LS: 'Africa',
    LR: 'Africa',
    MG: 'Africa',
    MW: 'Africa',
    ML: 'Africa',
    MR: 'Africa',
    NE: 'Africa',
    CG: 'Africa',
    RE: 'Africa',
    ST: 'Africa',
    SC: 'Africa',
    SL: 'Africa',
    SO: 'Africa',
    SS: 'Africa',
    SD: 'Africa',
    TG: 'Africa',
    ZM: 'Africa',
    FR: 'Europe',
    DE: 'Europe',
    IT: 'Europe',
    ES: 'Europe',
    NL: 'Europe',
    GB: 'Europe',
    UK: 'Europe',
    IE: 'Europe',
    BE: 'Europe',
    SE: 'Europe',
    NO: 'Europe',
    DK: 'Europe',
    FI: 'Europe',
    PT: 'Europe',
    AT: 'Europe',
    CH: 'Europe',
    PL: 'Europe',
    CZ: 'Europe',
    GR: 'Europe',
    HU: 'Europe',
    RO: 'Europe',
    BG: 'Europe',
    HR: 'Europe',
    RS: 'Europe',
    SK: 'Europe',
    SI: 'Europe',
    LT: 'Europe',
    LV: 'Europe',
    EE: 'Europe',
    CY: 'Europe',
    LU: 'Europe',
    MT: 'Europe',
    IS: 'Europe',
    AL: 'Europe',
    BA: 'Europe',
    MC: 'Europe',
    ME: 'Europe',
    MK: 'Europe',
    SM: 'Europe',
    UA: 'Europe',
    VA: 'Europe',
    BY: 'Europe',
    MD: 'Europe',
    LI: 'Europe',
    AD: 'Europe',
    CN: 'Asia',
    IN: 'Asia',
    JP: 'Asia',
    AE: 'Asia',
    SG: 'Asia',
    KR: 'Asia',
    MY: 'Asia',
    ID: 'Asia',
    TH: 'Asia',
    VN: 'Asia',
    PH: 'Asia',
    PK: 'Asia',
    SA: 'Asia',
    IL: 'Asia',
    HK: 'Asia',
    TR: 'Asia',
    IQ: 'Asia',
    IR: 'Asia',
    JO: 'Asia',
    KZ: 'Asia',
    KW: 'Asia',
    LB: 'Asia',
    OM: 'Asia',
    QA: 'Asia',
    SY: 'Asia',
    TW: 'Asia',
    BD: 'Asia',
    BH: 'Asia',
    BN: 'Asia',
    BT: 'Asia',
    KH: 'Asia',
    KG: 'Asia',
    LA: 'Asia',
    MV: 'Asia',
    MN: 'Asia',
    MM: 'Asia',
    NP: 'Asia',
    PS: 'Asia',
    TJ: 'Asia',
    TM: 'Asia',
    UZ: 'Asia',
    YE: 'Asia',
    AM: 'Asia',
    AZ: 'Asia',
    GE: 'Asia',
    LK: 'Asia',
    TL: 'Asia',
    US: 'North America',
    CA: 'North America',
    MX: 'North America',
    CR: 'North America',
    CU: 'North America',
    DO: 'North America',
    SV: 'North America',
    GT: 'North America',
    HT: 'North America',
    HN: 'North America',
    JM: 'North America',
    NI: 'North America',
    PA: 'North America',
    PR: 'North America',
    BS: 'North America',
    BB: 'North America',
    BZ: 'North America',
    AG: 'North America',
    DM: 'North America',
    GD: 'North America',
    KN: 'North America',
    LC: 'North America',
    VC: 'North America',
    TT: 'North America',
    BR: 'South America',
    AR: 'South America',
    CO: 'South America',
    CL: 'South America',
    PE: 'South America',
    VE: 'South America',
    EC: 'South America',
    BO: 'South America',
    PY: 'South America',
    UY: 'South America',
    GY: 'South America',
    SR: 'South America',
    GF: 'South America',
    FK: 'South America',
    AU: 'Oceania',
    NZ: 'Oceania',
    FJ: 'Oceania',
    PG: 'Oceania',
    SB: 'Oceania',
    VU: 'Oceania',
    KI: 'Oceania',
    MH: 'Oceania',
    FM: 'Oceania',
    NR: 'Oceania',
    PW: 'Oceania',
    WS: 'Oceania',
    TO: 'Oceania',
    TV: 'Oceania',
    NC: 'Oceania',
    PF: 'Oceania',
    AQ: 'Antarctica',
    DEFAULT: 'Unknown',
};
const getRegionFromCountryCode = (code) => {
    return regionMap[code.toUpperCase()] || regionMap.DEFAULT;
};
exports.getRegionFromCountryCode = getRegionFromCountryCode;
exports.countryToCurrencyMap = countries_1.countries.reduce((map, country) => {
    const code = country.alpha2?.toUpperCase();
    const currency = country.currency?.toUpperCase();
    if (code && currency)
        map[code] = currency;
    return map;
}, {});
exports.countryMetaMap = {
    AO: {
        name: 'Angola',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    BI: {
        name: 'Burundi',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    BJ: {
        name: 'Benin',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    BF: {
        name: 'Burkina Faso',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    BW: {
        name: 'Botswana',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    CF: {
        name: 'Central African Republic',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    CI: {
        name: "Côte d'Ivoire",
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    CM: {
        name: 'Cameroon',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    CD: {
        name: 'Congo, The Democratic Republic of the',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    CG: {
        name: 'Congo',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    CV: {
        name: 'Cape Verde',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    DJ: {
        name: 'Djibouti',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    DZ: {
        name: 'Algeria',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    EG: {
        name: 'Egypt',
        region: 'Africa',
        costs: { budget: 1410, mid: 2820, luxury: 5640 },
    },
    EH: {
        name: 'Western Sahara',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    ER: {
        name: 'Eritrea',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    ET: {
        name: 'Ethiopia',
        region: 'Africa',
        costs: { budget: 1710, mid: 3420, luxury: 6840 },
    },
    GA: {
        name: 'Gabon',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    GH: {
        name: 'Ghana',
        region: 'Africa',
        costs: { budget: 450, mid: 900, luxury: 1800 },
    },
    GM: {
        name: 'Gambia',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    GN: {
        name: 'Guinea',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    GQ: {
        name: 'Equatorial Guinea',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    GW: {
        name: 'Guinea-Bissau',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    KE: {
        name: 'Kenya',
        region: 'Africa',
        costs: { budget: 3900, mid: 7800, luxury: 15600 },
    },
    KM: {
        name: 'Comoros',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    LR: {
        name: 'Liberia',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    LS: {
        name: 'Lesotho',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    LY: {
        name: 'Libya',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    MG: {
        name: 'Madagascar',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    ML: {
        name: 'Mali',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    MR: {
        name: 'Mauritania',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    MU: {
        name: 'Mauritius',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    MA: {
        name: 'Morocco',
        region: 'Africa',
        costs: { budget: 300, mid: 600, luxury: 1200 },
    },
    MW: {
        name: 'Malawi',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    MZ: {
        name: 'Mozambique',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    NA: {
        name: 'Namibia',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    NE: {
        name: 'Niger',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    NG: {
        name: 'Nigeria',
        region: 'Africa',
        costs: { budget: 45000, mid: 90000, luxury: 180000 },
    },
    RW: {
        name: 'Rwanda',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    SC: {
        name: 'Seychelles',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    SD: {
        name: 'Sudan',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    SL: {
        name: 'Sierra Leone',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    SN: {
        name: 'Senegal',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    SO: {
        name: 'Somalia',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    SS: {
        name: 'South Sudan',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    ST: {
        name: 'Sao Tome and Principe',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    SZ: {
        name: 'Eswatini',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    TD: {
        name: 'Chad',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    TG: {
        name: 'Togo',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    TN: {
        name: 'Tunisia',
        region: 'Africa',
        costs: { budget: 93, mid: 186, luxury: 372 },
    },
    TZ: {
        name: 'Tanzania',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    UG: {
        name: 'Uganda',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    ZA: {
        name: 'South Africa',
        region: 'Africa',
        costs: { budget: 540, mid: 1080, luxury: 2160 },
    },
    ZM: {
        name: 'Zambia',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
    ZW: {
        name: 'Zimbabwe',
        region: 'Africa',
        costs: { budget: 18000, mid: 36000, luxury: 72000 },
    },
};
exports.travelMetaMap = {
    BJ: {
        name: 'Benin',
        bestTime: 'November to February',
        climate: 'Benin experiences Tropical climate with ideal conditions during these months.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Apr–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 35,
            meal: 6,
            transport: 4,
            activities: 20,
        },
    },
    GW: {
        name: 'Guinea-Bissau',
        bestTime: 'November to February',
        climate: 'Cool dry season is best for travel, especially to the Bijagós Islands.',
        drySeason: 'Nov–Apr',
        rainySeason: 'May–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 25,
            meal: 4,
            transport: 2,
            activities: 10,
        },
    },
    TG: {
        name: 'Togo',
        bestTime: 'November to February',
        climate: 'Cooler and drier months make for comfortable travel and exploration.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Apr–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 4,
            transport: 2,
            activities: 10,
        },
    },
    SD: {
        name: 'Sudan',
        bestTime: 'November to February',
        climate: 'Cooler temperatures and dry weather make this period ideal for visiting ancient sites and deserts.',
        drySeason: 'Nov–May',
        rainySeason: 'Jun–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 4,
            transport: 2,
            activities: 10,
        },
    },
    CG: {
        name: 'Republic of the Congo',
        bestTime: 'June to September',
        climate: 'Dry season offers better road access and opportunities for wildlife viewing in national parks.',
        drySeason: 'Jun–Sep',
        rainySeason: 'Oct–May',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 5,
            transport: 3,
            activities: 12,
        },
    },
    ST: {
        name: 'São Tomé and Príncipe',
        bestTime: 'June to September',
        climate: 'Dry season offers sunny days and calm seas, ideal for beach trips and rainforest hikes.',
        drySeason: 'Jun–Sep',
        rainySeason: 'Oct–May',
        costOfLiving: {
            level: 'Moderate',
            hotel: 40,
            meal: 6,
            transport: 3,
            activities: 15,
        },
    },
    SL: {
        name: 'Sierra Leone',
        bestTime: 'November to April',
        climate: 'Dry season features sunny weather and accessible beaches, ideal for travel and exploration.',
        drySeason: 'Nov–Apr',
        rainySeason: 'May–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 4,
            transport: 2,
            activities: 12,
        },
    },
    TN: {
        name: 'Tunisia',
        bestTime: 'March to May & September to November',
        climate: 'Mild temperatures and fewer crowds make spring and autumn ideal for sightseeing.',
        drySeason: 'May–Sep',
        rainySeason: 'Oct–Apr',
        costOfLiving: {
            level: 'Moderate',
            hotel: 45,
            meal: 7,
            transport: 3,
            activities: 18,
        },
    },
    UG: {
        name: 'Uganda',
        bestTime: 'June to August & December to February',
        climate: 'Dry seasons offer the best conditions for wildlife viewing and trekking.',
        drySeason: 'Dec–Feb & Jun–Aug',
        rainySeason: 'Mar–May & Sep–Nov',
        costOfLiving: {
            level: 'Low',
            hotel: 35,
            meal: 5,
            transport: 3,
            activities: 15,
        },
    },
    CF: {
        name: 'Central African Republic',
        bestTime: 'December to February',
        climate: 'Dry season provides safer roads and better access to remote areas.',
        drySeason: 'Dec–Feb',
        rainySeason: 'Mar–Nov',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 4,
            transport: 3,
            activities: 12,
        },
    },
    NG: {
        name: 'Nigeria',
        bestTime: 'December to February',
        climate: 'Nigeria has a tropical climate ideal for travel during the harmattan and dry season.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Apr–Oct',
        costOfLiving: {
            level: 'Moderate',
            hotel: 50,
            meal: 10,
            transport: 5,
            activities: 30,
        },
    },
    SN: {
        name: 'Senegal',
        bestTime: 'November to February',
        climate: 'Cool and dry Harmattan season offers ideal conditions for travel and festivals.',
        drySeason: 'Nov–May',
        rainySeason: 'Jun–Oct',
        costOfLiving: {
            level: 'Moderate',
            hotel: 45,
            meal: 6,
            transport: 3,
            activities: 17,
        },
    },
    SC: {
        name: 'Seychelles',
        bestTime: 'April to May & October to November',
        climate: 'Transitional months offer calm seas, clear skies, and fewer tourists.',
        drySeason: 'May–Sep',
        rainySeason: 'Nov–Mar',
        costOfLiving: {
            level: 'High',
            hotel: 100,
            meal: 15,
            transport: 10,
            activities: 40,
        },
    },
    SS: {
        name: 'South Sudan',
        bestTime: 'December to March',
        climate: 'Dry season with lower humidity and more accessible roads for travel.',
        drySeason: 'Dec–Mar',
        rainySeason: 'Apr–Nov',
        costOfLiving: {
            level: 'Low',
            hotel: 35,
            meal: 5,
            transport: 3,
            activities: 12,
        },
    },
    SO: {
        name: 'Somalia',
        bestTime: 'December to February',
        climate: 'Mild temperatures and low rainfall make this the most favorable travel period.',
        drySeason: 'Dec–Mar',
        rainySeason: 'Apr–May & Oct–Nov',
        costOfLiving: {
            level: 'Low',
            hotel: 25,
            meal: 4,
            transport: 2,
            activities: 10,
        },
    },
    GH: {
        name: 'Ghana',
        bestTime: 'November to March',
        climate: 'Ghana is best visited during the dry season when conditions are ideal for outdoor travel.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Apr–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 40,
            meal: 8,
            transport: 3,
            activities: 15,
        },
    },
    ZM: {
        name: 'Zambia',
        bestTime: 'May to October',
        climate: 'Dry season offers clear skies, cooler temperatures, and prime wildlife viewing.',
        drySeason: 'May–Oct',
        rainySeason: 'Nov–Apr',
        costOfLiving: {
            level: 'Moderate',
            hotel: 40,
            meal: 6,
            transport: 4,
            activities: 20,
        },
    },
    KE: {
        name: 'Kenya',
        bestTime: 'June to October',
        climate: 'Kenya’s dry season is perfect for safaris and wildlife viewing.',
        drySeason: 'Jun–Oct',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'Moderate',
            hotel: 60,
            meal: 12,
            transport: 6,
            activities: 25,
        },
    },
    ZA: {
        name: 'South Africa',
        bestTime: 'May to September',
        climate: 'Cool and dry conditions ideal for wildlife and scenic travel.',
        drySeason: 'May–Sep',
        rainySeason: 'Oct–Apr',
        costOfLiving: {
            level: 'Moderate',
            hotel: 70,
            meal: 15,
            transport: 7,
            activities: 35,
        },
    },
    DZ: {
        name: 'Algeria',
        bestTime: 'March to May',
        climate: 'Mediterranean climate, best visited during spring.',
        drySeason: 'Mar–May',
        rainySeason: 'Oct–Feb',
        costOfLiving: {
            level: 'Moderate',
            hotel: 60,
            meal: 10,
            transport: 5,
            activities: 25,
        },
    },
    AO: {
        name: 'Angola',
        bestTime: 'May to October',
        climate: 'Dry season is ideal for exploring Angola’s natural beauty.',
        drySeason: 'May–Oct',
        rainySeason: 'Nov–Apr',
        costOfLiving: {
            level: 'Low',
            hotel: 45,
            meal: 7,
            transport: 4,
            activities: 20,
        },
    },
    BW: {
        name: 'Botswana',
        bestTime: 'May to September',
        climate: 'Cool and dry months are perfect for safaris and wildlife.',
        drySeason: 'May–Sep',
        rainySeason: 'Oct–Apr',
        costOfLiving: {
            level: 'Moderate',
            hotel: 75,
            meal: 14,
            transport: 7,
            activities: 40,
        },
    },
    BF: {
        name: 'Burkina Faso',
        bestTime: 'November to February',
        climate: 'Travel is best during the dry, cooler season.',
        drySeason: 'Nov–Feb',
        rainySeason: 'Jun–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 5,
            transport: 3,
            activities: 15,
        },
    },
    BI: {
        name: 'Burundi',
        bestTime: 'June to August',
        climate: 'Mild dry season offers the best travel conditions.',
        drySeason: 'Jun–Aug',
        rainySeason: 'Sep–May',
        costOfLiving: {
            level: 'Low',
            hotel: 25,
            meal: 4,
            transport: 2,
            activities: 12,
        },
    },
    CM: {
        name: 'Cameroon',
        bestTime: 'December to February',
        climate: 'Dry season offers easier travel conditions.',
        drySeason: 'Dec–Feb',
        rainySeason: 'Mar–Nov',
        costOfLiving: {
            level: 'Moderate',
            hotel: 50,
            meal: 8,
            transport: 4,
            activities: 20,
        },
    },
    CV: {
        name: 'Cape Verde',
        bestTime: 'November to June',
        climate: 'Pleasant dry weather ideal for beach activities.',
        drySeason: 'Nov–Jun',
        rainySeason: 'Jul–Oct',
        costOfLiving: {
            level: 'Moderate',
            hotel: 55,
            meal: 9,
            transport: 4,
            activities: 22,
        },
    },
    TD: {
        name: 'Chad',
        bestTime: 'November to February',
        climate: 'Travel is easiest during the cooler dry season.',
        drySeason: 'Nov–Feb',
        rainySeason: 'May–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 6,
            transport: 3,
            activities: 15,
        },
    },
    KM: {
        name: 'Comoros',
        bestTime: 'May to October',
        climate: 'Dry and cooler weather ideal for tourism.',
        drySeason: 'May–Oct',
        rainySeason: 'Nov–Apr',
        costOfLiving: {
            level: 'Low',
            hotel: 35,
            meal: 6,
            transport: 3,
            activities: 18,
        },
    },
    CD: {
        name: 'DR Congo',
        bestTime: 'June to August',
        climate: 'The dry season is best for travel and exploration.',
        drySeason: 'Jun–Aug',
        rainySeason: 'Sep–May',
        costOfLiving: {
            level: 'Low',
            hotel: 40,
            meal: 7,
            transport: 4,
            activities: 19,
        },
    },
    DJ: {
        name: 'Djibouti',
        bestTime: 'November to February',
        climate: 'Cooler months make travel more comfortable.',
        drySeason: 'Nov–Feb',
        rainySeason: 'Mar–Oct',
        costOfLiving: {
            level: 'Moderate',
            hotel: 50,
            meal: 10,
            transport: 5,
            activities: 23,
        },
    },
    EG: {
        name: 'Egypt',
        bestTime: 'October to April',
        climate: 'Mild temperatures ideal for historical tourism.',
        drySeason: 'Oct–Apr',
        rainySeason: 'May–Sep',
        costOfLiving: {
            level: 'Moderate',
            hotel: 60,
            meal: 12,
            transport: 6,
            activities: 28,
        },
    },
    GQ: {
        name: 'Equatorial Guinea',
        bestTime: 'December to February',
        climate: 'Best weather for sightseeing and travel.',
        drySeason: 'Dec–Feb',
        rainySeason: 'Mar–Nov',
        costOfLiving: {
            level: 'Moderate',
            hotel: 65,
            meal: 13,
            transport: 6,
            activities: 30,
        },
    },
    ER: {
        name: 'Eritrea',
        bestTime: 'December to February',
        climate: 'Cool and dry climate makes it easier to explore.',
        drySeason: 'Dec–Feb',
        rainySeason: 'Jun–Sep',
        costOfLiving: {
            level: 'Low',
            hotel: 40,
            meal: 6,
            transport: 3,
            activities: 17,
        },
    },
    SZ: {
        name: 'Eswatini',
        bestTime: 'May to September',
        climate: 'Ideal wildlife viewing and travel months.',
        drySeason: 'May–Sep',
        rainySeason: 'Oct–Apr',
        costOfLiving: {
            level: 'Moderate',
            hotel: 50,
            meal: 9,
            transport: 5,
            activities: 20,
        },
    },
    ET: {
        name: 'Ethiopia',
        bestTime: 'October to February',
        climate: 'Dry and sunny, best for hiking and cultural visits.',
        drySeason: 'Oct–Feb',
        rainySeason: 'Mar–Sep',
        costOfLiving: {
            level: 'Low',
            hotel: 38,
            meal: 7,
            transport: 3,
            activities: 18,
        },
    },
    GA: {
        name: 'Gabon',
        bestTime: 'June to August',
        climate: 'Short dry season with fewer rains.',
        drySeason: 'Jun–Aug',
        rainySeason: 'Sep–May',
        costOfLiving: {
            level: 'Moderate',
            hotel: 55,
            meal: 11,
            transport: 5,
            activities: 25,
        },
    },
    GM: {
        name: 'Gambia',
        bestTime: 'November to May',
        climate: 'Dry season is ideal for beach tourism.',
        drySeason: 'Nov–May',
        rainySeason: 'Jun–Oct',
        costOfLiving: {
            level: 'Low',
            hotel: 35,
            meal: 6,
            transport: 3,
            activities: 15,
        },
    },
    GN: {
        name: 'Guinea',
        bestTime: 'December to February',
        climate: 'Cool dry season provides best travel conditions.',
        drySeason: 'Dec–Feb',
        rainySeason: 'Mar–Nov',
        costOfLiving: {
            level: 'Low',
            hotel: 30,
            meal: 5,
            transport: 3,
            activities: 14,
        },
    },
    TZ: {
        name: 'Tanzania',
        bestTime: 'June to October',
        climate: 'Dry season with clear skies and cooler temperatures, ideal for safaris and trekking.',
        drySeason: 'Jun–Oct',
        rainySeason: 'Nov–May',
        costOfLiving: {
            level: 'Moderate',
            hotel: 40,
            meal: 6,
            transport: 4,
            activities: 20,
        },
    },
    LY: {
        name: 'Libya',
        bestTime: 'October to March',
        climate: 'Libya has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'Moderate',
            hotel: 39,
            meal: 20,
            transport: 9,
            activities: 20,
        },
    },
    LS: {
        name: 'Lesotho',
        bestTime: 'May to September',
        climate: 'Lesotho has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'Moderate',
            hotel: 32,
            meal: 9,
            transport: 3,
            activities: 40,
        },
    },
    LR: {
        name: 'Liberia',
        bestTime: 'May to September',
        climate: 'Liberia has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Oct–Feb',
        rainySeason: 'May–Nov',
        costOfLiving: {
            level: 'High',
            hotel: 87,
            meal: 14,
            transport: 8,
            activities: 21,
        },
    },
    MG: {
        name: 'Madagascar',
        bestTime: 'May to September',
        climate: 'Madagascar has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Sep–Dec',
        costOfLiving: {
            level: 'Low',
            hotel: 57,
            meal: 15,
            transport: 9,
            activities: 26,
        },
    },
    MW: {
        name: 'Malawi',
        bestTime: 'December to February',
        climate: 'Malawi has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'May–Sep',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'Low',
            hotel: 62,
            meal: 6,
            transport: 6,
            activities: 16,
        },
    },
    ML: {
        name: 'Mali',
        bestTime: 'December to February',
        climate: 'Mali has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Oct–Feb',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'Low',
            hotel: 88,
            meal: 18,
            transport: 7,
            activities: 21,
        },
    },
    MR: {
        name: 'Mauritania',
        bestTime: 'October to March',
        climate: 'Mauritania has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'High',
            hotel: 91,
            meal: 18,
            transport: 5,
            activities: 33,
        },
    },
    MU: {
        name: 'Mauritius',
        bestTime: 'October to March',
        climate: 'Mauritius has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Apr–Oct',
        costOfLiving: {
            level: 'Moderate',
            hotel: 34,
            meal: 10,
            transport: 4,
            activities: 25,
        },
    },
    MA: {
        name: 'Morocco',
        bestTime: 'December to February',
        climate: 'Morocco has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Oct–Feb',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'High',
            hotel: 60,
            meal: 10,
            transport: 8,
            activities: 29,
        },
    },
    MZ: {
        name: 'Mozambique',
        bestTime: 'December to February',
        climate: 'Mozambique has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Mar–May',
        costOfLiving: {
            level: 'Moderate',
            hotel: 63,
            meal: 20,
            transport: 10,
            activities: 39,
        },
    },
    NA: {
        name: 'Namibia',
        bestTime: 'May to September',
        climate: 'Namibia has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'Oct–Feb',
        rainySeason: 'Sep–Dec',
        costOfLiving: {
            level: 'High',
            hotel: 51,
            meal: 18,
            transport: 8,
            activities: 17,
        },
    },
    NE: {
        name: 'Niger',
        bestTime: 'October to March',
        climate: 'Niger has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'May–Sep',
        rainySeason: 'Apr–Oct',
        costOfLiving: {
            level: 'High',
            hotel: 63,
            meal: 14,
            transport: 5,
            activities: 20,
        },
    },
    ZW: {
        name: 'Zimbabwe',
        bestTime: 'May to October',
        climate: 'Dry season brings pleasant weather and excellent conditions for visiting Victoria Falls and national parks.',
        drySeason: 'May–Oct',
        rainySeason: 'Nov–Apr',
        costOfLiving: {
            level: 'Moderate',
            hotel: 45,
            meal: 6,
            transport: 3,
            activities: 18,
        },
    },
    CI: {
        name: 'Ivory Coast (Côte d’Ivoire)',
        bestTime: 'November to March',
        climate: 'Cooler dry season offers the most comfortable travel weather, especially along the coast.',
        drySeason: 'Nov–Mar',
        rainySeason: 'Apr–Oct',
        costOfLiving: {
            level: 'Moderate',
            hotel: 40,
            meal: 5,
            transport: 3,
            activities: 15,
        },
    },
    RW: {
        name: 'Rwanda',
        bestTime: 'December to February',
        climate: 'Rwanda has a climate with distinct dry and rainy seasons, best visited in dry months.',
        drySeason: 'May–Sep',
        rainySeason: 'Sep–Dec',
        costOfLiving: {
            level: 'High',
            hotel: 34,
            meal: 9,
            transport: 8,
            activities: 25,
        },
    },
};
function getTravelMeta(input) {
    const code = input.trim().toUpperCase();
    const name = input.trim().toLowerCase();
    const country = african_countries_1.africanCountries.find((c) => c.code === code ||
        c.alpha2 === code ||
        c.alpha3 === code ||
        c.name.toLowerCase() === name);
    if (!country)
        return null;
    return {
        name: country.name,
        capital: country.capital,
        currencyCode: country.currency,
        currencySymbol: country.currencySymbol || country.currency,
        languages: country.languages,
        topCities: [country.capital],
        regions: country.regions,
        states: country.states,
        travelMeta: exports.travelMetaMap[country.alpha2] || {
            name: country.name,
            bestTime: 'Year-round',
            climate: 'Varies by region',
            drySeason: 'N/A',
            rainySeason: 'N/A',
            costOfLiving: {
                level: 'Moderate',
                hotel: 50,
                meal: 10,
                transport: 5,
                activities: 20,
            },
        },
        costs: exports.countryMetaMap[country.alpha2]?.costs || {
            budget: 18000,
            mid: 36000,
            luxury: 72000,
        },
    };
}
function resolveCountryCode(input) {
    if (!input)
        return null;
    const normalized = input.trim().toUpperCase();
    const lowerInput = input.trim().toLowerCase();
    const matchInAfrica = african_countries_1.africanCountries.find((c) => c.code === normalized ||
        c.alpha2 === normalized ||
        c.alpha3 === normalized ||
        c.name.toLowerCase() === lowerInput);
    if (matchInAfrica)
        return matchInAfrica.alpha2;
    const matchGlobal = countries_1.countries.find((c) => [c.code, c.alpha2, c.alpha3, c.name, c.officialName]
        .filter(Boolean)
        .map((val) => val.toLowerCase())
        .includes(lowerInput));
    return matchGlobal ? matchGlobal.alpha2 || matchGlobal.code : null;
}
function generateExcerpt(content, wordLimit = 30) {
    return content.split(' ').slice(0, wordLimit).join(' ') + '...';
}
//# sourceMappingURL=util.js.map