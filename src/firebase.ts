import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import firebaseConfig from '../firebase-applet-config.json'

export function normalizeLocalhost(): string | null {
  if (typeof window === 'undefined') return null
  const url = new URL(window.location.href)
  if (url.hostname === '127.0.0.1') {
    url.hostname = 'localhost'
    window.location.replace(url.toString())
    return null
  }
  return url.toString()
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId)
export const auth = getAuth(app)

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string
  operationType: OperationType
  path: string | null
  authInfo: {
    userId?: string | null
    email?: string | null
    emailVerified?: boolean | null
    isAnonymous?: boolean | null
    tenantId?: string | null
    providerInfo?: { providerId?: string | null; email?: string | null }[]
  }
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const u = auth.currentUser
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid,
      email: u?.email,
      emailVerified: u?.emailVerified,
      isAnonymous: u?.isAnonymous,
      tenantId: u?.tenantId,
      providerInfo:
        u?.providerData?.map((p) => ({ providerId: p.providerId, email: p.email })) || [],
    },
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo))
  throw new Error(JSON.stringify(errInfo))
}

const popupFallbackCodes = new Set([
  'auth/popup-blocked',
  'auth/popup-closed-by-user',
  'auth/cancelled-popup-request',
  'auth/unauthorized-domain',
])

export async function signInWithGoogle() {
  const standalone = normalizeLocalhost()
  if (!standalone) return { openedExternal: false as const, error: '' }
  try {
    await signInWithPopup(auth, new GoogleAuthProvider())
    return { openedExternal: false as const, error: '' }
  } catch (err) {
    const code = (err as { code?: string })?.code || ''
    const inFrame = typeof window !== 'undefined' && window.self !== window.top
    if (inFrame || popupFallbackCodes.has(code)) {
      return {
        openedExternal: true as const,
        error:
          code === 'auth/unauthorized-domain'
            ? 'This preview domain is not authorized yet. Open in a browser tab to sign in.'
            : 'Sign-in popup was blocked or closed. Open in a browser tab to sign in.',
      }
    }
    return {
      openedExternal: false as const,
      error: err instanceof Error ? err.message : 'Unable to sign in right now.',
    }
  }
}

export async function signOutAccount() {
  await signOut(auth)
}
