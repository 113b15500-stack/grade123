import admin from 'firebase-admin';
import fs from 'node:fs';
import path from 'node:path';

function getCredential() {
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    const credentialPath = path.resolve(process.cwd(), process.env.GOOGLE_APPLICATION_CREDENTIALS);

    if (fs.existsSync(credentialPath)) {
      const serviceAccount = JSON.parse(fs.readFileSync(credentialPath, 'utf8'));
      return admin.credential.cert(serviceAccount);
    }
  }

  if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
    return admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
    });
  }

  return admin.credential.applicationDefault();
}

if (!admin.apps.length) {
  admin.initializeApp({
    credential: getCredential()
  });
}

export const firebaseAdmin = admin;
export const db = admin.firestore();
export const FieldValue = admin.firestore.FieldValue;
