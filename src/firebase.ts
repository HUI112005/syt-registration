import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// 如果以后要用 Storage，可以保留这行
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC5SiCKmy95QLEpYCHRMNfLBYbHTT-2PbI",
  authDomain: "syt-registration.firebaseapp.com",
  projectId: "syt-registration",
  // 如果不用 Storage，可以暂时不写 storageBucket
  storageBucket: "syt-registration.firebasestorage.app",
  messagingSenderId: "1040032541979",
  appId: "1:1040032541979:web:3d7e0777abc79de00fb7be",
  measurementId: "G-V36990K50J"
};

const app = initializeApp(firebaseConfig);

// Firestore 数据库
export const db = getFirestore(app);

// Storage（可选，如果不用可以先不导出）
export const storage = getStorage(app);