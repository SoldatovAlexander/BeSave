import fs from 'fs';
import path from 'path';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc } from 'firebase/firestore';

const configRaw = fs.readFileSync(path.join(process.cwd(), 'firebase-applet-config.json'), 'utf8');
const firebaseConfig = JSON.parse(configRaw);
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);

async function clean() {
  const querySnapshot = await getDocs(collection(db, "posts"));
  for (const d of querySnapshot.docs) {
    if (d.data().title === "Test Test") {
      await deleteDoc(d.ref);
      console.log("Deleted test post");
    }
  }
}
clean();
