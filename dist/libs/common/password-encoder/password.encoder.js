"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordEncoder = void 0;
const bcrypt = require("bcryptjs");
class PasswordEncoder {
    static hash(password) {
        return bcrypt.hash(password, 10);
    }
    static compare(password, hashedPassword) {
        return bcrypt.compare(password, hashedPassword);
    }
}
exports.PasswordEncoder = PasswordEncoder;
//# sourceMappingURL=password.encoder.js.map