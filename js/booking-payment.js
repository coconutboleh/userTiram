import { getFirestore, doc, updateDoc } from
"https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const db = getFirestore();

const params = new URLSearchParams(window.location.search);
const bookingId = params.get("id");

async function confirmPayment(){
  await updateDoc(doc(db, "bookings", bookingId), {
    status: "pending_approval"
  });

  alert("Payment submitted");
}
window.confirmPayment = confirmPayment;
