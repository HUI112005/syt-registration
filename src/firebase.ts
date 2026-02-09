import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// 如果以后要用 Storage，可以保留这行
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  // 如果不用 Storage，可以暂时不写 storageBucket
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};


const app = initializeApp(firebaseConfig);

// Firestore 数据库
export const db = getFirestore(app);

// Storage（可选，如果不用可以先不导出）
export const storage = getStorage(app);