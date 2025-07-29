import * as admin from 'firebase-admin';
import { Injectable } from '@nestjs/common';
import { Config } from 'src/config';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class FirebaseAuthService {
  constructor() {
    let serviceAccount: admin.ServiceAccount;

    if (process.env.FIREBASE_CONFIG_B64) {
      // In Vercel (or any env-based deployment)
      serviceAccount = JSON.parse(
        Buffer.from(process.env.FIREBASE_CONFIG_B64, 'base64').toString('utf8'),
      );
    } else {
      // In local dev — read from file
      const filePath = path.resolve(
        __dirname,
        '../../../config/withinafrica-firebase.json',
      );
      if (!fs.existsSync(filePath)) {
        throw new Error(`Firebase config file not found at ${filePath}`);
      }
      serviceAccount = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: Config.FIREBASE_PROJECT_ID,
    });
  }

  async verifyToken(token: string): Promise<admin.auth.DecodedIdToken> {
    try {
      const decodedToken = await admin.auth().verifyIdToken(token);
      return decodedToken;
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
