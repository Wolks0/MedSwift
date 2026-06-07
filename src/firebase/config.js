import { initializeApp } from 'firebase/app';

import { getAuth } from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey:
    'AIzaSyB-1cVSPpJBVEkEhnKMSFwPf7masHtkIz4',

  authDomain:
    'medswift-e8d7c.firebaseapp.com',

  projectId: 'medswift-e8d7c',

  storageBucket:
    'medswift-e8d7c.firebasestorage.app',

  messagingSenderId:
    '536571065218',

  appId:
    '1:536571065218:web:77cf21284746eecfe8159b',
};

const app =
  initializeApp(firebaseConfig);

export const auth =
  getAuth(app);

export const db =
  getFirestore(app);

export const storage =
  getStorage(app);

export default app;
