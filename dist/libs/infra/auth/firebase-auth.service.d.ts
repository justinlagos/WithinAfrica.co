import * as admin from 'firebase-admin';
export declare class FirebaseAuthService {
    constructor();
    verifyToken(token: string): Promise<admin.auth.DecodedIdToken>;
}
