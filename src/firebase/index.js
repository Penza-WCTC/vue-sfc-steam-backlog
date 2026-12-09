// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, collection } from "firebase/firestore";
import { getStorage, ref } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAamgdK9DQlSAHaBvon5zte7sAnnnwgaPQ",
  authDomain: "js2-backlog-app.firebaseapp.com",
  projectId: "js2-backlog-app",
  storageBucket: "js2-backlog-app.firebasestorage.app",
  messagingSenderId: "1024317769108",
  appId: "1:1024317769108:web:a5873a173ea3c2d453bb81"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
// const userCollection = collection(db, 'users');
const mediaCollection = collection(db, 'backlogList');
const reviewCollection = collection(db, 'reviews')
const activeCollection = collection(db, 'active')

export {db, mediaCollection, reviewCollection, activeCollection}