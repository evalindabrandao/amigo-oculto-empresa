// 1) Título que aparece no site
const APP_TITLE = "Amigo Oculto Empresa";

// 2) Lista dos participantes (um nome por linha, entre aspas, com vírgula no fim)
const NAMES = [
  "Mussa João ",
  "Gonçalves Do Nascimento ",
  "Helena Tomela ",
  "Suzinela Fernandes ",
  "Celestina Moniz ",
  "Pedro João ",
  "Graça João ",
  "Delfina Nascimento ",
  "Elizania Florêncio ",
  "Tresor Nunes"
];

// 3) Dados do teu projeto Firebase (Configurações → Geral → As tuas apps)
const firebaseConfig = {
  apiKey: "AIzaSyA__2mu5xW8S8-SDzANSmMQalrXLqlN62Q",
  authDomain: "amigo-oculto-empresa.firebaseapp.com",
  projectId:"amigo-oculto-empresa",
  storageBucket: "amigo-oculto-empresa.firebasestorage.app",
  messagingSenderId: "532786030399",
  appId: "1:532786030399:web:4ebbd05954a1a113fa158a"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
