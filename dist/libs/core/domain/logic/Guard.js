"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guard = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class Guard {
    static extractAndThrowError(errors) {
        if (errors.length > 0) {
            if (errors[0].children && errors[0].children.length > 0) {
                return Guard.extractAndThrowError(errors[0].children[0].children);
            }
            const e = errors[0];
            const key = Object.keys(e.constraints || {})[0];
            const payload = {
                property: e.property,
                error: key ? e.constraints[key] : '',
            };
            return {
                fields: payload,
                errMsg: payload.error,
            };
        }
        else {
            return null;
        }
    }
    static validateAndError(data) {
        const errors = (0, class_validator_1.validateSync)(data, {
            whitelist: true,
        });
        const response = Guard.extractAndThrowError(errors);
        if (response == null) {
            return;
        }
        return { errMsg: response.errMsg };
    }
    static validate(validationClass, props) {
        const validatedProps = (0, class_transformer_1.plainToInstance)(validationClass, props, {
            enableImplicitConversion: true,
        });
        return Guard.validateAndError(validatedProps);
    }
}
exports.Guard = Guard;
//# sourceMappingURL=Guard.js.map