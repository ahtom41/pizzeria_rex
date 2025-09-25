import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
apiKey: "AIzaSyCRHSK8Yxu6xvGsfIr6OihqyVgIFFHCSIg",
  authDomain: "mobilestart-5ba06.firebaseapp.com",
  projectId: "mobilestart-5ba06",
  storageBucket: "mobilestart-5ba06.firebasestorage.app",
  messagingSenderId: "287852294752",
  appId: "1:287852294752:web:75612c21f86eddebc30905",
  measurementId: "G-ZR3G0B88QW"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth };
