// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

// ⚠️ ให้ก๊อบปี้ firebaseConfig ชุดเดียวกับในหน้า index.html ของคุณมาวางตรงนี้
const firebaseConfig = {
  apiKey: "AIzaSyBwxWg-IfBHJbfnZvpW3kuJ-u9eLam2xuw",
  authDomain: "my-lost-and-found1.firebaseapp.com",
  projectId: "my-lost-and-found1",
  storageBucket: "my-lost-and-found1.firebasestorage.app",
  messagingSenderId: "865559731053",
  appId: "1:865559731053:web:fef5397bad34a9abb81864",
  measurementId: "G-SWZ85Z7V3B"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// ฟังก์ชันดักจับข้อความเมื่อแอปอยู่เบื้องหลังหรือปิดหน้าจออยู่ แล้วสั่งให้เด้งการแจ้งเตือน
messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/favicon.ico' // สามารถเปลี่ยนเป็นลิงก์ไอคอนแอปของคุณได้
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});