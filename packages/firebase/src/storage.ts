import {
  ref,
  uploadBytes,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll,
  UploadTask,
  UploadMetadata,
} from 'firebase/storage';
import { getFirebaseStorage, STORAGE_PATHS } from './config';

// Upload file
export async function uploadFile(
  path: string,
  file: File | Blob,
  metadata?: UploadMetadata
): Promise<string> {
  const storage = getFirebaseStorage();
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file, metadata);
  return getDownloadURL(storageRef);
}

// Upload with progress tracking
export function uploadFileWithProgress(
  path: string,
  file: File | Blob,
  onProgress: (progress: number) => void,
  metadata?: UploadMetadata
): UploadTask {
  const storage = getFirebaseStorage();
  const storageRef = ref(storage, path);
  const uploadTask = uploadBytesResumable(storageRef, file, metadata);

  uploadTask.on('state_changed', (snapshot) => {
    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
    onProgress(progress);
  });

  return uploadTask;
}

// Get download URL
export async function getFileUrl(path: string): Promise<string> {
  const storage = getFirebaseStorage();
  const storageRef = ref(storage, path);
  return getDownloadURL(storageRef);
}

// Delete file
export async function deleteFile(path: string): Promise<void> {
  const storage = getFirebaseStorage();
  const storageRef = ref(storage, path);
  await deleteObject(storageRef);
}

// List files in a directory
export async function listFiles(path: string): Promise<string[]> {
  const storage = getFirebaseStorage();
  const storageRef = ref(storage, path);
  const result = await listAll(storageRef);
  return result.items.map((item) => item.fullPath);
}

// Helper functions for specific upload types
export async function uploadProfileImage(
  userId: string,
  file: File
): Promise<string> {
  const path = `${STORAGE_PATHS.PROFILE_IMAGES}/${userId}/${file.name}`;
  return uploadFile(path, file, { contentType: file.type });
}

export async function uploadCourseVideo(
  courseId: string,
  moduleId: string,
  file: File,
  onProgress: (progress: number) => void
): Promise<string> {
  const path = `${STORAGE_PATHS.COURSE_VIDEOS}/${courseId}/${moduleId}/${file.name}`;
  const uploadTask = uploadFileWithProgress(path, file, onProgress, {
    contentType: file.type,
  });

  await uploadTask;
  return getFileUrl(path);
}

export async function uploadCourseThumbnail(
  courseId: string,
  file: File
): Promise<string> {
  const path = `${STORAGE_PATHS.COURSE_THUMBNAILS}/${courseId}/${file.name}`;
  return uploadFile(path, file, { contentType: file.type });
}

export async function uploadProjectAttachment(
  projectId: string,
  studentId: string,
  file: File
): Promise<string> {
  const path = `${STORAGE_PATHS.PROJECT_ATTACHMENTS}/${projectId}/${studentId}/${file.name}`;
  return uploadFile(path, file, { contentType: file.type });
}

export async function uploadProposal(
  studentId: string,
  file: File
): Promise<string> {
  const path = `${STORAGE_PATHS.PROPOSALS}/${studentId}/${file.name}`;
  return uploadFile(path, file, { contentType: file.type });
}

export async function uploadDailyLogAttachment(
  studentId: string,
  logId: string,
  file: File
): Promise<string> {
  const path = `${STORAGE_PATHS.DAILY_LOG_ATTACHMENTS}/${studentId}/${logId}/${file.name}`;
  return uploadFile(path, file, { contentType: file.type });
}

export async function uploadCertificate(
  studentId: string,
  file: Blob
): Promise<string> {
  const path = `${STORAGE_PATHS.CERTIFICATES}/${studentId}/certificate.pdf`;
  return uploadFile(path, file, { contentType: 'application/pdf' });
}
