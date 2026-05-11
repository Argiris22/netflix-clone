import React, { useRef } from "react";
import "../Assets/Styles/SignupScreen.css";
import { auth } from "../APIs/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

function SignupScreen() {
  // ============================================
  // (1) VARIABLE DECLARATION
  // ============================================
  // Refs για να διαβάζουμε τις τιμές των input fields
  // Χρησιμοποιούμε useRef αντί για useState γιατί δεν χρειαζόμαστε
  // re-render όταν αλλάζει η τιμή - απλά διαβάζουμε την τιμή όταν γίνει submit
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // ============================================
  // (2) USE EFFECTS
  // ============================================
  // Δεν υπάρχουν useEffects σε αυτό το component

  // ============================================
  // (3) FUNCTIONS
  // ============================================

  // Δημιουργεί νέο λογαριασμό με email & password μέσω Firebase Auth
  const register = (e) => {
    e.preventDefault(); // Αποτρέπει το refresh της σελίδας από το form submit

    createUserWithEmailAndPassword(
      auth,
      emailRef.current.value, // Διαβάζει την τιμή του email input
      passwordRef.current.value, // Διαβάζει την τιμή του password input
    )
      .then((authUser) => {
        // ⚠️ Να αφαιρεθεί πριν το production
        console.log("Επιτυχία:", authUser);
      })
      .catch((error) => alert(error.message)); // Εμφανίζει το μήνυμα σφάλματος
  };

  // Συνδέει υπάρχοντα χρήστη με email & password μέσω Firebase Auth
  const signIn = (e) => {
    e.preventDefault(); // Αποτρέπει το refresh της σελίδας από το form submit

    signInWithEmailAndPassword(
      auth,
      emailRef.current.value, // Διαβάζει την τιμή του email input
      passwordRef.current.value, // Διαβάζει την τιμή του password input
    )
      .then((authUser) => {
        // ⚠️ Να αφαιρεθεί πριν το production
        console.log("Συνδέθηκες:", authUser);
      })
      .catch((error) => alert(error.message)); // Εμφανίζει το μήνυμα σφάλματος
  };

  // ============================================
  // RETURN (JSX)
  // ============================================
  return (
    <div className="signupScreen">
      <form>
        <h1>Sign in</h1>

        {/* Input fields - συνδεδεμένα με Refs για να διαβάζουμε τις τιμές τους */}
        <input ref={emailRef} placeholder="Email" type="email" />
        <input ref={passwordRef} placeholder="Password" type="password" />

        {/* Κουμπί σύνδεσης - καλεί τη signIn function */}
        <button type="submit" onClick={signIn}>
          Sign In
        </button>

        <h4>
          <span className="signupScreen__gray">New to Netflix? </span>
          {/* Κουμπί εγγραφής - καλεί τη register function */}
          <span className="signupScreen__link" onClick={register}>
            Sign Up now.
          </span>
        </h4>
      </form>
    </div>
  );
}

export default SignupScreen;
