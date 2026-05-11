import React, { useEffect, useState } from "react";
import "../Assets/Styles/PlansScreen.css";
import db from "../APIs/firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  onSnapshot,
} from "firebase/firestore";
import { useSelector } from "react-redux";
import { selectUser } from "../features/userSlice";

function PlansScreen() {
  // ============================================
  // (1) VARIABLE DECLARATION
  // ============================================
  const [products, setProducts] = useState([]); // Τα διαθέσιμα πακέτα συνδρομής από Firestore
  const [loading, setLoading] = useState(false); // Loading state κατά τη διάρκεια του checkout
  const [subscription, setSubscription] = useState(null); // Η τρέχουσα συνδρομή του χρήστη
  const user = useSelector(selectUser); // Ο συνδεδεμένος χρήστης από το Redux store

  // ============================================
  // (2) USE EFFECTS
  // ============================================

  // Φέρνει την τρέχουσα συνδρομή του χρήστη από το Firestore
  // Τρέχει όταν αλλάζει το user.uid (δηλαδή όταν κάνει login)
  useEffect(() => {
    if (user?.uid) {
      const fetchSubscription = async () => {
        // Διαβάζει τη συλλογή: customers/{userId}/subscriptions
        const subRef = collection(db, "customers", user.uid, "subscriptions");
        const querySnapshot = await getDocs(subRef);

        querySnapshot.forEach((subDoc) => {
          setSubscription({
            role: subDoc.data().role, // π.χ. "basic", "premium"
            current_period_end: subDoc.data().current_period_end.seconds, // Πότε λήγει
            current_period_start: subDoc.data().current_period_start.seconds, // Πότε ξεκίνησε
          });
        });
      };

      fetchSubscription();
    }
  }, [user?.uid]);

  // Φέρνει όλα τα διαθέσιμα προϊόντα/πακέτα από το Firestore
  // Τρέχει μια φορά όταν φορτώσει το component
  useEffect(() => {
    const fetchProducts = async () => {
      // Παίρνει μόνο τα active προϊόντα από τη συλλογή "products"
      const productsRef = collection(db, "products");
      const q = query(productsRef, where("active", "==", true));
      const querySnapshot = await getDocs(q);

      const productsData = {};
      for (const productDoc of querySnapshot.docs) {
        productsData[productDoc.id] = productDoc.data();

        // Για κάθε προϊόν, φέρνει και τις τιμές του από το subcollection "prices"
        const pricesRef = collection(db, "products", productDoc.id, "prices");
        const priceSnap = await getDocs(pricesRef);

        priceSnap.docs.forEach((price) => {
          productsData[productDoc.id].prices = {
            priceId: price.id, // Το ID της τιμής (χρειάζεται για το Stripe checkout)
            priceData: price.data(), // Τα δεδομένα τιμής (ποσό, νόμισμα κλπ)
          };
        });
      }

      setProducts(productsData);
    };

    fetchProducts();
  }, []);

  // ============================================
  // (3) FUNCTIONS
  // ============================================

  // Ξεκινάει τη διαδικασία πληρωμής μέσω Stripe
  // Δημιουργεί ένα checkout_session στο Firestore
  // και το Stripe Firebase Extension δημιουργεί αυτόματα το checkout URL
  const loadCheckout = async (priceId) => {
    setLoading(true);

    // Δημιουργεί νέο έγγραφο στο: customers/{userId}/checkout_sessions
    const docRef = await addDoc(
      collection(db, "customers", user.uid, "checkout_sessions"),
      {
        price: priceId, // Ποιο πακέτο αγοράζει
        success_url: window.location.origin, // Που πηγαίνει μετά την επιτυχία
        cancel_url: window.location.origin, // Που πηγαίνει αν ακυρώσει
      },
    );

    // Παρακολουθεί το έγγραφο σε real-time
    // Όταν το Stripe δημιουργήσει το URL, κάνει redirect τον χρήστη
    onSnapshot(docRef, async (snap) => {
      const data = snap.data();
      if (!data) return;

      const { error, url } = data;

      if (error) {
        alert(`An error occurred: ${error.message}`);
        setLoading(false);
        return;
      }

      // Μόλις το Stripe δώσει το checkout URL → redirect!
      if (url) {
        window.location.assign(url);
      }
    });
  };

  // ============================================
  // RETURN (JSX)
  // ============================================
  return (
    <div className="plansScreen">
      {/* Εμφανίζει την ημερομηνία ανανέωσης αν ο χρήστης έχει ήδη συνδρομή */}
      {subscription && (
        <p>
          Renewal date:{" "}
          {new Date(
            subscription.current_period_end * 1000,
          ).toLocaleDateString()}
        </p>
      )}

      {/* Εμφανίζει κάθε διαθέσιμο πακέτο */}
      {Object.entries(products).map(([productId, productsData]) => {
        // ⚠️ DEBUGGING - να αφαιρεθεί πριν το production
        console.log(
          "Product Name:",
          productsData.name,
          "| User Role:",
          subscription?.role,
        );

        // Ελέγχει αν αυτό το πακέτο είναι το τρέχον του χρήστη
        // Συγκρίνει το όνομα του προϊόντος με το role της συνδρομής
        const isCurrentPackage = subscription?.role
          ? productsData.name
              ?.toLowerCase()
              .includes(subscription.role.toLowerCase())
          : false;

        return (
          <div
            key={productId}
            className={`plansScreen__plan ${isCurrentPackage ? "planScreen__plan--disabled" : ""}`}
          >
            <div className="planScreen__info">
              <h5>{productsData.name}</h5>
              <h6>{productsData.description}</h6>
            </div>

            {/* Το κουμπί είναι disabled αν φορτώνει ή αν είναι το τρέχον πακέτο */}
            <button
              onClick={() =>
                !isCurrentPackage && loadCheckout(productsData.prices.priceId)
              }
              disabled={loading || isCurrentPackage}
            >
              {loading
                ? "Loading..."
                : isCurrentPackage
                  ? "Current Package"
                  : "Subscribe"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default PlansScreen;
