import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// INSERT MY FIREBASE CONFIG HERE
const firebaseConfig = {
  apiKey: "AIzaSyA1r7zdYvTolMf1R9HCo3emRb1MfoOQrUc",
  authDomain: "my-portfolio-35ff5.firebaseapp.com",
  databaseURL: "https://my-portfolio-35ff5-default-rtdb.firebaseio.com",
  projectId: "my-portfolio-35ff5",
  storageBucket: "my-portfolio-35ff5.firebasestorage.app",
  messagingSenderId: "487521798626",
  appId: "1:487521798626:web:b9e5e1b4700e790dc591bb"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Helper function to upload images
export const uploadImage = async (file: File, path: string): Promise<string> => {
  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};