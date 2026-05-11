import { createSlice } from "@reduxjs/toolkit";

// Δημιουργούμε το "Slice" για τον χρήστη.
// Στο Redux Toolkit, το slice περιλαμβάνει το state και τους τρόπους που αυτό αλλάζει.
export const userSlice = createSlice({
  name: "user", // Το όνομα του slice (χρησιμοποιείται στα action types)
  initialState: {
    user: null, // Αρχική κατάσταση: κανένας χρήστης συνδεδεμένος
  },

  // Οι "reducers" ορίζουν πώς αλλάζει το state
  reducers: {
    // Action για τη σύνδεση: παίρνει τα δεδομένα του χρήστη (payload) και τα αποθηκεύει
    login: (state, action) => {
      state.user = action.payload;
    },
    // Action για την αποσύνδεση: επαναφέρει τον χρήστη στο null
    logout: (state) => {
      state.user = null;
    },
  },
});

// Εξάγουμε τα Actions (login, logout) για να τα χρησιμοποιούμε με την dispatch()
export const { login, logout } = userSlice.actions;

// Selector: Μια συνάρτηση που μας επιτρέπει να τραβάμε τον χρήστη
// από το store μέσα στα components (π.χ. με το useSelector)
export const selectUser = (state) => state.user.user;

// Εξάγουμε τον reducer για να τον προσθέσουμε στο κεντρικό store.js
export default userSlice.reducer;
