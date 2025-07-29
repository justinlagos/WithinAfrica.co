"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseAuthService = void 0;
const admin = require("firebase-admin");
const common_1 = require("@nestjs/common");
const config_1 = require("../../../config");
const util_1 = require("../../common/helpers/util");
const fs = require("fs");
const path = require("path");
let FirebaseAuthService = class FirebaseAuthService {
    constructor() {
        let serviceAccount;
        if (process.env.FIREBASE_CONFIG_B64) {
            serviceAccount = JSON.parse(Buffer.from(process.env.FIREBASE_CONFIG_B64, 'base64').toString('utf8'));
        }
        else {
            const filePath = path.resolve(__dirname, '../../../config/withinafrica-firebase.json');
            if (!fs.existsSync(filePath)) {
                throw new Error(`Firebase config file not found at ${filePath}`);
            }
            serviceAccount = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
            projectId: config_1.Config.FIREBASE_PROJECT_ID,
        });
    }
    async verifyToken(token) {
        try {
            const decodedToken = await admin.auth().verifyIdToken(token);
            return decodedToken;
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.FirebaseAuthService = FirebaseAuthService;
exports.FirebaseAuthService = FirebaseAuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], FirebaseAuthService);
//# sourceMappingURL=firebase-auth.service.js.map