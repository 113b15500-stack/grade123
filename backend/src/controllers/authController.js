import { db, FieldValue } from '../firebase/admin.js';

export async function getMe(req, res) {
  const userRef = db.collection('users').doc(req.user.uid);
  const snapshot = await userRef.get();

  if (!snapshot.exists) {
    await userRef.set({
      uid: req.user.uid,
      name: req.user.name,
      email: req.user.email,
      createdAt: FieldValue.serverTimestamp()
    });
  }

  const userSnapshot = await userRef.get();
  res.json({ id: userSnapshot.id, ...userSnapshot.data() });
}
