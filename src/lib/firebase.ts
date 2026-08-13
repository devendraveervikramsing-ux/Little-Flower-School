import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  onAuthStateChanged,
  User,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updateEmail,
  updatePassword,
  sendPasswordResetEmail,
  createUserWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  getDocs, 
  getDoc,
  doc, 
  setDoc, 
  addDoc, 
  deleteDoc,
  onSnapshot
} from 'firebase/firestore';
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  uploadBytesResumable,
  getDownloadURL,
  deleteObject
} from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';
import { MediaItem } from '../types';

// Initialize App
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

if (typeof window !== 'undefined') {
  console.log('Active Firebase Project ID:', firebaseConfig.projectId);
}

// Auth and Storage
export const auth = getAuth(app);
export const storage = getStorage(app);

// Firestore instance targeting specific database ID if available
export const db = (firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)') 
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Fetch single document
export async function fetchDocument<T>(collectionName: string, id: string): Promise<T | null> {
  const path = `${collectionName}/${id}`;
  try {
    const docRef = doc(db, collectionName, id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as T;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

// Fetch entire collection
export async function fetchCollection<T>(collectionName: string): Promise<T[]> {
  try {
    const colRef = collection(db, collectionName);
    const snapshot = await getDocs(colRef);
    if (snapshot.empty) return [];
    return snapshot.docs.map(docSnap => ({
      id: docSnap.id,
      ...docSnap.data()
    })) as T[];
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionName);
    return [];
  }
}

// Save or merge document
export async function saveDocument(collectionName: string, id: string, data: any): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    const docRef = doc(db, collectionName, id);
    await setDoc(docRef, { ...data, updatedAt: Date.now() }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Create new document in collection
export async function createDocument(collectionName: string, data: any): Promise<string> {
  try {
    const colRef = collection(db, collectionName);
    const docRef = await addDoc(colRef, {
      ...data,
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collectionName);
    return '';
  }
}

// Delete document
export async function removeDocument(collectionName: string, id: string): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Convert file to Data URL as ultimate fallback for offline/storage issues
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Upload File with real progress percentage monitoring & Media Library registration
export async function uploadFileWithProgress(
  file: File, 
  folder: string = 'website/cms',
  onProgress?: (progressPercent: number) => void
): Promise<{ url: string; mediaItem: MediaItem }> {
  const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const fileName = `${Date.now()}_${sanitizedName}`;
  const storagePath = `${folder}/${fileName}`;
  const isVideo = file.type.startsWith('video/');
  const mediaType: 'image' | 'video' = isVideo ? 'video' : 'image';

  let finalUrl = '';

  try {
    const fileRef = ref(storage, storagePath);
    const uploadTask = uploadBytesResumable(fileRef, file);

    await new Promise<void>((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const percent = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          if (onProgress) onProgress(percent);
        },
        (error) => {
          console.warn('Firebase Storage upload Task Error:', error);
          reject(error);
        },
        async () => {
          try {
            finalUrl = await getDownloadURL(uploadTask.snapshot.ref);
            resolve();
          } catch (err) {
            reject(err);
          }
        }
      );
    });
  } catch (storageErr) {
    console.warn('Firebase Storage direct upload failed, using high-speed Data URL fallback:', storageErr);
    finalUrl = await fileToDataUrl(file);
    if (onProgress) onProgress(100);
  }

  // Create MediaItem record in Firestore media library
  const mediaRecord: MediaItem = {
    id: `med_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    title: file.name,
    type: mediaType,
    url: finalUrl,
    storagePath,
    size: file.size,
    fileType: file.type || (isVideo ? 'video/mp4' : 'image/png'),
    category: folder,
    createdAt: Date.now()
  };

  try {
    await saveDocument('media', mediaRecord.id, mediaRecord);
  } catch (err) {
    console.warn('Could not save media record in Firestore:', err);
  }

  return { url: finalUrl, mediaItem: mediaRecord };
}

// Upload image helper (backwards compatibility)
export async function uploadImageToStorage(file: File, folder: string = 'website/cms'): Promise<string> {
  const result = await uploadFileWithProgress(file, folder);
  return result.url;
}

// Delete image/video from Firebase Storage & Media Library
export async function deleteStorageFile(storagePath: string, mediaId?: string): Promise<void> {
  if (mediaId) {
    try {
      await removeDocument('media', mediaId);
    } catch (err) {
      console.warn('Could not remove media document:', err);
    }
  }

  if (storagePath) {
    try {
      const imageRef = ref(storage, storagePath);
      await deleteObject(imageRef);
    } catch (err) {
      console.warn('Could not delete file from Firebase Storage:', err);
    }
  }
}

export { 
  onAuthStateChanged, 
  reauthenticateWithCredential, 
  EmailAuthProvider, 
  updateEmail, 
  updatePassword, 
  sendPasswordResetEmail,
  createUserWithEmailAndPassword,
  signOut
};

