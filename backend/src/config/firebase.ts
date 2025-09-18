import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

// 检查是否有完整的Firebase凭据
const hasFirebaseCredentials = process.env.FIREBASE_PROJECT_ID && 
                              process.env.FIREBASE_CLIENT_EMAIL && 
                              process.env.FIREBASE_PRIVATE_KEY &&
                              process.env.FIREBASE_DATABASE_URL;

let app = null;

if (hasFirebaseCredentials) {
  // 只有在提供了完整凭据时才初始化Firebase
  console.log('🔧 使用真实Firebase配置');
  
  const firebaseConfig = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  };

  try {
    if (getApps().length === 0) {
      app = initializeApp({
        credential: cert(firebaseConfig),
        databaseURL: process.env.FIREBASE_DATABASE_URL,
      });
    } else {
      app = getApps()[0];
    }
    console.log('✅ Firebase初始化成功');
  } catch (error) {
    console.log('⚠️  Firebase初始化失败，将使用内存存储:', error instanceof Error ? error.message : 'Unknown error');
    app = null;
  }
} else {
  // 开发模式，没有提供Firebase凭据
  console.log('🔧 开发模式：使用内存存储 (未配置Firebase凭据)');
  app = null;
}

// 导出Firebase服务，如果没有初始化则导出null
export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;
export const firebase = app;