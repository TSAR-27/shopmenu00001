const firebaseConfig = {
  apiKey: "AIzaSyC82GtHZx5hcNFtLA5QeML96eMzd55y574",
  authDomain: "shop-00001-17578.firebaseapp.com",
  projectId: "shop-00001-17578",
  storageBucket: "shop-00001-17578.firebasestorage.app",
  messagingSenderId: "964294926960",
  appId: "1:964294926960:web:4dfc633a0dcee034ee4ab5"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => "₹" + Number(n).toLocaleString("en-IN");
