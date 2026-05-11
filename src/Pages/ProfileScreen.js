import React from "react";
import { auth } from "../APIs/firebase"; // Για το signOut
import Nav from "../Components/Nav"; // Η μπάρα πλοήγησης
import PlansScreen from "./PlansScreen"; // Τα διαθέσιμα πακέτα συνδρομής
import { useSelector } from "react-redux";
import { selectUser } from "../features/userSlice"; // Παίρνει τον χρήστη από το Redux
import "../Assets/Styles/ProfileScreen.css";
import "../Assets/Styles/PlansScreen.css";

function ProfileScreen() {
  // ============================================
  // (1) VARIABLE DECLARATION
  // ============================================
  // Παίρνει τα στοιχεία του συνδεδεμένου χρήστη από το Redux store
  const user = useSelector(selectUser);

  // ============================================
  // (2) USE EFFECTS
  // ============================================
  // Δεν υπάρχουν useEffects σε αυτό το component

  // ============================================
  // (3) FUNCTIONS
  // ============================================
  // Δεν υπάρχουν functions σε αυτό το component
  // Το signOut καλείται inline στο onClick

  // ============================================
  // RETURN (JSX)
  // ============================================
  return (
    <div className="profileScreen">
      {/* Η μπάρα πλοήγησης πάνω-πάνω */}
      <Nav />

      <div className="profileScreen__body">
        <h1>Edit my Profile</h1>

        <div className="profileScreen__info">
          {/* Avatar εικόνα του χρήστη - στατική προς το παρόν */}
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
            alt="User Avatar"
          />

          <div className="profileScreen__details">
            {/* Εμφανίζει το email του συνδεδεμένου χρήστη */}
            {/* Το ?. σημαίνει "αν υπάρχει user, δείξε το email" */}
            <h2>{user?.email}</h2>

            <div className="profileScreen__plans">
              <h3>Plans</h3>

              {/* Εμφανίζει τα διαθέσιμα πακέτα και την τρέχουσα συνδρομή */}
              <PlansScreen />

              {/* Κουμπί αποσύνδεσης - καλεί το Firebase signOut */}
              <button
                onClick={() => auth.signOut()}
                className="profileScreen__signOut"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileScreen;
