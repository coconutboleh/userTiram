import { getAuth } from
"https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore, addDoc, collection, serverTimestamp } from
"https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const auth = getAuth();
const db = getFirestore();

document.getElementById("bookingForm").addEventListener("submit", async (e)=>{
  e.preventDefault();

  const user = auth.currentUser;
  if(!user){
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  const docRef = await addDoc(collection(db, "bookings"), {
    userId: user.uid,
    packageId: "PKG001",
    status: "pending_payment",
    createdAt: serverTimestamp()
  });

  // Redirect
  window.location.href =
    `booking-payment.html?id=${docRef.id}`;
});
