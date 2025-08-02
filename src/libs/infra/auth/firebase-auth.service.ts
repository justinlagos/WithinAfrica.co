import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { Config } from 'src/config';
import { handleErrorCatch } from 'src/libs/common/helpers/util';

@Injectable()
export class FirebaseAuthService {
  constructor() {
    // Check if Firebase app is already initialized to avoid duplicate initialization
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: Config.FIREBASE_PROJECT_ID,
          clientEmail: Config.FIREBASE_CLIENT_EMAIL,
          privateKey: Config.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'), // Handle escaped newlines
        }),
        projectId: Config.FIREBASE_PROJECT_ID,
      });
    }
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
