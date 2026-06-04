import { firebaseAdmin } from '../firebase/admin.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: 'Missing Firebase ID token' });
    }

    const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      name: decodedToken.name || decodedToken.email || 'Teacher'
    };

    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired Firebase ID token' });
  }
}
