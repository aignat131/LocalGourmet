import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAnalytics, logEvent } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: "AIzaSyCVNus38wO2R9K7zPV2I7EcQPB0Tiuuizg",
  authDomain: "localgourmet-f060b.firebaseapp.com",
  projectId: "localgourmet-f060b",
  storageBucket: "localgourmet-f060b.firebasestorage.app",
  messagingSenderId: "1095974682934",
  appId: "1:1095974682934:web:67e7eb76104460ff3d3397",
  measurementId: "G-CWJ8BJZ23P"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const analytics = getAnalytics(app)
export { logEvent }
