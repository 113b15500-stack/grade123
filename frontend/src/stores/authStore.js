import { reactive } from 'vue';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase/config';

export const authStore = reactive({
  user: null,
  token: '',
  loading: true
});

export function initAuth() {
  return new Promise((resolve) => {
    onAuthStateChanged(auth, async (user) => {
      authStore.user = user;
      authStore.token = user ? await user.getIdToken() : '';
      authStore.loading = false;
      resolve(user);
    });
  });
}

export async function login(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  authStore.user = credential.user;
  authStore.token = await credential.user.getIdToken();
}

export async function logout() {
  await signOut(auth);
  authStore.user = null;
  authStore.token = '';
}
