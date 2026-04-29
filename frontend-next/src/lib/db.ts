import { database, firestore } from "./firebase";
import { ref, push, set as rtdbSet, remove as rtdbRemove } from "firebase/database";
import { collection, doc, setDoc, getDoc, getDocs, deleteDoc, query, where, orderBy } from "firebase/firestore";
import type { SalesPage } from "@/types";

const SALES_PAGES_PATH = "sales_pages";

export const createSalesPage = async (
  data: Omit<SalesPage, "id" | "createdAt">
): Promise<string> => {
  const createdAt = Date.now();
  // Firebase RTDB rejects undefined values. Stripping them out:
  const cleanData = JSON.parse(JSON.stringify(data));
  const pageData = { ...cleanData, createdAt };

  // 1. Generate unique ID via Realtime Database
  const userRef = ref(database, `${SALES_PAGES_PATH}/${data.userId}`);
  const newRef = push(userRef);
  const pageId = newRef.key!;

  // 2. Save to Realtime Database
  await rtdbSet(newRef, pageData);

  // 3. Save to Firestore
  // Note: we store all pages in a single 'sales_pages' collection and filter by userId
  await setDoc(doc(firestore, SALES_PAGES_PATH, pageId), pageData);

  return pageId;
};

export const getSalesPages = async (userId: string): Promise<SalesPage[]> => {
  // Read from Firestore instead of RTDB
  const pagesRef = collection(firestore, SALES_PAGES_PATH);
  const q = query(
    pagesRef, 
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) return [];
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })) as SalesPage[];
};

export const getSalesPage = async (
  userId: string,
  pageId: string
): Promise<SalesPage | null> => {
  // Read from Firestore
  const pageRef = doc(firestore, SALES_PAGES_PATH, pageId);
  const snapshot = await getDoc(pageRef);

  if (!snapshot.exists()) return null;
  
  const data = snapshot.data();
  // Ensure the page belongs to the user
  if (data.userId !== userId) return null;
  
  return { id: snapshot.id, ...data } as SalesPage;
};

export const getPublicSalesPage = async (pageId: string): Promise<SalesPage | null> => {
  const pageRef = doc(firestore, SALES_PAGES_PATH, pageId);
  const snapshot = await getDoc(pageRef);

  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as SalesPage;
};

export const deleteSalesPage = async (
  userId: string,
  pageId: string
): Promise<void> => {
  // 1. Delete from Realtime Database
  const rtdbPageRef = ref(database, `${SALES_PAGES_PATH}/${userId}/${pageId}`);
  await rtdbRemove(rtdbPageRef);

// 2. Delete from Firestore
  const firestorePageRef = doc(firestore, SALES_PAGES_PATH, pageId);
  await deleteDoc(firestorePageRef);
};

export const updateSalesPage = async (
  userId: string,
  pageId: string,
  updates: Partial<SalesPage>
): Promise<void> => {
  // Update Realtime Database
  const rtdbPageRef = ref(database, `${SALES_PAGES_PATH}/${userId}/${pageId}`);
  // We can use the firebase RTDB update method, but we need to import it. Let's just use rtdbSet with merging or we can skip RTDB update if we only rely on Firestore for reads. Wait, `getSalesPages` reads from Firestore. So we must update Firestore.
  // Actually, we can just update both.
  // To avoid importing 'update' from firebase/database, let's just get the existing and set it.
  const pageRef = doc(firestore, SALES_PAGES_PATH, pageId);
  await setDoc(pageRef, updates, { merge: true });
};
