import React, { useState } from "react";
import "../Assets/Styles/LoginScreen.css";
import SignupScreen from "./SignupScreen";

function LoginScreen() {
  // ============================================
  // (1) VARIABLE DECLARATION
  // ============================================
  // State που ελέγχει αν εμφανίζεται το SignupScreen ή η αρχική σελίδα
  const [signIn, setSignIn] = useState(false);

  // ============================================
  // (2) USE EFFECTS
  // ============================================
  // Δεν υπάρχουν useEffects σε αυτό το component

  // ============================================
  // (3) FUNCTIONS
  // ============================================
  // Δεν υπάρχουν functions σε αυτό το component
  // Τα onClick handlers είναι απλά inline arrow functions

  // ============================================
  // RETURN (JSX)
  // ============================================
  return (
    <div className="loginScreen">
      {/* Το background με το logo και το κουμπί Sign In */}
      <div className="loginScreen_background">
        <img
          className="loginScreen__logo"
          src="https://i0.wp.com/www.smartprix.com/bytes/wp-content/uploads/2024/05/cover-14.jpg?fit=1280%2C720&ssl=1"
          alt=""
        />

        {/* Κουμπί που αλλάζει το signIn σε true → εμφανίζει το SignupScreen */}
        <button onClick={() => setSignIn(true)} className="loginScreen_button">
          Sign in
        </button>

        {/* Gradient overlay πάνω στο background */}
        <div className="loginScreen__gradient" />
      </div>

      <div className="loginScreen__body">
        {/* Αν ο χρήστης έχει πατήσει Sign In → δείξε το SignupScreen */}
        {/* Αλλιώς → δείξε την αρχική σελίδα με το κείμενο και τη φόρμα */}
        {signIn ? (
          <SignupScreen />
        ) : (
          <>
            <h1>Unlimited Films, Tv Series and more.</h1>
            <h2>Watch anywhere. Cancel at any time.</h2>
            <h3>
              Ready to watch? Enter your email to create or restart your
              membership.
            </h3>

            {/* Φόρμα εισαγωγής email για να ξεκινήσει ο χρήστης */}
            <div className="loginScreen__input">
              <form>
                <input type="email" placeholder="Email Adress..." />
                {/* Κουμπί που επίσης αλλάζει το signIn σε true */}
                <button
                  onClick={() => setSignIn(true)}
                  className="loginScreen__getStarted"
                >
                  LETS GO
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginScreen;
