import { initializeApp } from
  "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  query,
  orderBy,
  limit,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAZZSifKH7GOuW5PW2GmNg4tmoou32DQMQ",
  authDomain: "tiram-travel.firebaseapp.com",
  projectId: "tiram-travel",
  storageBucket: "tiram-travel.firebasestorage.app",
  messagingSenderId: "8394573578",
  appId: "1:8394573578:web:a60705a840b48f276c9cf3"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function loadLatestNews(){
  const grid = document.getElementById("latestNewsGrid");

  const q = query(
    collection(db, "news"),
    orderBy("createdAt", "desc"),
    limit(3)
  );

  const snap = await getDocs(q);

  let newsData = [];

  if (snap.empty) {
    // Use sample news data with Firebase Storage images
    newsData = [
      {
        imageUrl: "https://firebasestorage.googleapis.com/v0/b/tiram-travel.firebasestorage.app/o/pictures%20update%2Fnews1.png?alt=media&token=86e2681f-62de-477c-a6ed-c2add0aabe2b",
        category: "Pengumuman",
        title: "Hiring Internship 2026",
        description: "Membuka Peluang Praktikal di Tiram Travel Sdn Bhd."
      },
      {
        imageUrl: "https://firebasestorage.googleapis.com/v0/b/tiram-travel.firebasestorage.app/o/pictures%20update%2Fnews2.png?alt=media&token=25f7358e-94a5-4fa4-a09b-0db3e29f6222",
        category: "Pengumuman",
        title: "Jawatan Kosong 2026",
        description: "Kemasukan di HQ Johor Bahru Sahaja !"
      },
      {
        imageUrl: "https://firebasestorage.googleapis.com/v0/b/tiram-travel.firebasestorage.app/o/pictures%20update%2Fnews3.png?alt=media&token=5591006a-c2f0-41b3-9bb1-a09c3fabda09",
        category: "Info Perjalanan",
        title: "Panduan Lengkap Persiapan Umrah",
        description: "Ketahui segala keperluan dokumen, vaksin, dan persiapan untuk perjalanan umrah anda."
      }
    ];
  } else {
    newsData = snap.docs.map(doc => doc.data());
  }

  grid.innerHTML = newsData.map(n => {
    return `
      <div class="news-card">
        ${n.imageUrl ? `<img src="${n.imageUrl}" alt="${n.title}" style="width:100%;height:200px;object-fit:cover;border-radius:8px;margin-bottom:12px;">` : ''}
        <span>${n.category || "Update"}</span>
        <h4>${n.title}</h4>
        <p>${n.description}</p>
      </div>
    `;
  }).join("");
}

loadLatestNews();
