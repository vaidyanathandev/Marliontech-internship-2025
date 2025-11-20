import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  DocumentData,
  QueryConstraint,
  DocumentReference,
  CollectionReference,
  onSnapshot,
  Unsubscribe,
  writeBatch,
  increment,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { getFirebaseDb, COLLECTIONS } from './config';

// Generic document operations
export async function getDocument<T>(
  collectionName: string,
  documentId: string
): Promise<T | null> {
  const db = getFirebaseDb();
  const docRef = doc(db, collectionName, documentId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as T;
  }
  return null;
}

export async function setDocument<T extends DocumentData>(
  collectionName: string,
  documentId: string,
  data: T,
  merge: boolean = false
): Promise<void> {
  const db = getFirebaseDb();
  const docRef = doc(db, collectionName, documentId);
  await setDoc(docRef, { ...data, updatedAt: serverTimestamp() }, { merge });
}

export async function updateDocument(
  collectionName: string,
  documentId: string,
  data: Partial<DocumentData>
): Promise<void> {
  const db = getFirebaseDb();
  const docRef = doc(db, collectionName, documentId);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteDocument(
  collectionName: string,
  documentId: string
): Promise<void> {
  const db = getFirebaseDb();
  const docRef = doc(db, collectionName, documentId);
  await deleteDoc(docRef);
}

// Query operations
export async function queryDocuments<T>(
  collectionName: string,
  constraints: QueryConstraint[]
): Promise<T[]> {
  const db = getFirebaseDb();
  const collectionRef = collection(db, collectionName);
  const q = query(collectionRef, ...constraints);
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as T[];
}

export async function getAllDocuments<T>(collectionName: string): Promise<T[]> {
  const db = getFirebaseDb();
  const collectionRef = collection(db, collectionName);
  const querySnapshot = await getDocs(collectionRef);

  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as T[];
}

// Real-time listeners
export function subscribeToDocument<T>(
  collectionName: string,
  documentId: string,
  callback: (data: T | null) => void
): Unsubscribe {
  const db = getFirebaseDb();
  const docRef = doc(db, collectionName, documentId);

  return onSnapshot(docRef, (docSnap) => {
    if (docSnap.exists()) {
      callback({ id: docSnap.id, ...docSnap.data() } as T);
    } else {
      callback(null);
    }
  });
}

export function subscribeToCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[],
  callback: (data: T[]) => void
): Unsubscribe {
  const db = getFirebaseDb();
  const collectionRef = collection(db, collectionName);
  const q = query(collectionRef, ...constraints);

  return onSnapshot(q, (querySnapshot) => {
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as T[];
    callback(data);
  });
}

// Batch operations
export async function batchWrite(
  operations: Array<{
    type: 'set' | 'update' | 'delete';
    collection: string;
    id: string;
    data?: DocumentData;
  }>
): Promise<void> {
  const db = getFirebaseDb();
  const batch = writeBatch(db);

  operations.forEach(({ type, collection: collectionName, id, data }) => {
    const docRef = doc(db, collectionName, id);

    switch (type) {
      case 'set':
        batch.set(docRef, { ...data, updatedAt: serverTimestamp() });
        break;
      case 'update':
        batch.update(docRef, { ...data, updatedAt: serverTimestamp() });
        break;
      case 'delete':
        batch.delete(docRef);
        break;
    }
  });

  await batch.commit();
}

// Helper exports for field values
export {
  where,
  orderBy,
  limit,
  startAfter,
  increment,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
  Timestamp,
};

// Generate document ID
export function generateDocId(collectionName: string): string {
  const db = getFirebaseDb();
  return doc(collection(db, collectionName)).id;
}
