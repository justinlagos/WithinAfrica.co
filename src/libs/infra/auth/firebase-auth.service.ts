import * as admin from 'firebase-admin';
import { Injectable } from '@nestjs/common';
import { Config } from 'src/config';
import { handleErrorCatch } from 'src/libs/common/helpers/util';

@Injectable()
export class FirebaseAuthService {
  constructor() {
    admin.initializeApp({
      credential: admin.credential.cert(
        'src/config/withinafrica-firebase.json',
      ),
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
