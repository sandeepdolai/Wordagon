import { useEffect, useRef, useState } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { doc, onSnapshot, serverTimestamp, setDoc, type Unsubscribe } from 'firebase/firestore'
import {
  auth,
  db,
  handleFirestoreError,
  normalizeLocalhost,
  OperationType,
  signInWithGoogle,
  signOutAccount,
} from './firebase'
import { mergeProfileStats, mergeStudyData, type SyncedStats, type SyncedStudy } from './sync'

type LearnerDoc = {
  ownerId: string
  displayName: string
  study: SyncedStudy
  stats: SyncedStats
  updatedAt?: unknown
}

function clampStudy(study: SyncedStudy): SyncedStudy {
  const historyEntries = Object.entries(study.history).slice(0, 2000)
  return {
    mode: study.mode,
    path: Object.fromEntries(Object.entries(study.path).slice(0, 20)),
    feedback: Boolean(study.feedback),
    lang: String(study.lang).slice(0, 12),
    level: Number(study.level) || 0,
    size: Number(study.size) || 100,
    audio: Boolean(study.audio),
    voice: Object.fromEntries(Object.entries(study.voice).slice(0, 20)),
    stars: study.stars.slice(0, 500),
    history: Object.fromEntries(historyEntries),
    days: study.days.slice(-3650),
    readings: Boolean(study.readings),
    katakana: Boolean(study.katakana),
  }
}

function clampStats(stats: SyncedStats): SyncedStats {
  return {
    best: Math.max(0, Math.floor(stats.best || 0)),
    matches: Math.max(0, Math.floor(stats.matches || 0)),
    wins: Math.max(0, Math.floor(stats.wins || 0)),
    seconds: Math.min(60, Math.max(2, Math.floor(stats.seconds || 10))),
    opponent: Math.min(2, Math.max(0, Math.floor(stats.opponent || 0))),
    light: Boolean(stats.light),
  }
}

export function useAccount({
  studyData,
  applyStudy,
  statsData,
  applyStats,
}: {
  studyData: SyncedStudy
  applyStudy: (next: SyncedStudy) => void
  statsData: SyncedStats
  applyStats: (next: SyncedStats) => void
}) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle')
  const [authError, setAuthError] = useState('')
  const [needsExternalBrowser, setNeedsExternalBrowser] = useState(false)

  const latestStudy = useRef(studyData)
  latestStudy.current = studyData
  const latestStats = useRef(statsData)
  latestStats.current = statsData
  const suppressNextWrite = useRef(false)
  const hasHydratedUser = useRef<string | null>(null)

  useEffect(() => {
    normalizeLocalhost()
    if (typeof window !== 'undefined' && window.self !== window.top) {
      setNeedsExternalBrowser(true)
    }
  }, [])

  async function writeCloud(currentUser: User, study: SyncedStudy, stats: SyncedStats) {
    const path = 'learners/' + currentUser.uid
    setSyncState('syncing')
    try {
      const payload: LearnerDoc = {
        ownerId: currentUser.uid,
        displayName: (currentUser.displayName || 'Learner').slice(0, 100),
        study: clampStudy(study),
        stats: clampStats(stats),
        updatedAt: serverTimestamp(),
      }
      await setDoc(doc(db, 'learners', currentUser.uid), payload, { merge: true })
      setSyncState('synced')
      setAuthError('')
    } catch (err) {
      setSyncState('error')
      setAuthError('Could not save cloud progress right now.')
      handleFirestoreError(err, OperationType.WRITE, path)
    }
  }

  useEffect(() => {
    let unsubDoc: Unsubscribe | null = null
    const unsubAuth = onAuthStateChanged(auth, (nextUser) => {
      unsubDoc?.()
      unsubDoc = null
      setUser(nextUser)
      setReady(true)
      if (!nextUser) {
        hasHydratedUser.current = null
        setSyncState('idle')
        return
      }
      const ref = doc(db, 'learners', nextUser.uid)
      unsubDoc = onSnapshot(
        ref,
        (snap) => {
          const remote = snap.exists() ? (snap.data() as Partial<LearnerDoc>) : undefined
          const mergedStudy = mergeStudyData(latestStudy.current, remote?.study)
          const mergedStats = mergeProfileStats(latestStats.current, remote?.stats)
          const firstHydration = hasHydratedUser.current !== nextUser.uid
          hasHydratedUser.current = nextUser.uid

          if (
            JSON.stringify(mergedStudy) !== JSON.stringify(latestStudy.current) ||
            JSON.stringify(mergedStats) !== JSON.stringify(latestStats.current)
          ) {
            suppressNextWrite.current = true
            applyStudy(mergedStudy)
            applyStats(mergedStats)
          }

          if (firstHydration || !snap.exists()) {
            void writeCloud(nextUser, mergedStudy, mergedStats).catch(() => {})
          } else {
            setSyncState('synced')
          }
        },
        (err) => {
          setSyncState('error')
          setAuthError('Cloud sync paused due to permissions or network.')
          handleFirestoreError(err, OperationType.GET, 'learners/' + nextUser.uid)
        },
      )
    })
    return () => {
      unsubDoc?.()
      unsubAuth()
    }
  }, [])

  useEffect(() => {
    if (!user || hasHydratedUser.current !== user.uid) return
    if (suppressNextWrite.current) {
      suppressNextWrite.current = false
      return
    }
    const timer = setTimeout(() => {
      void writeCloud(user, studyData, statsData).catch(() => {})
    }, 650)
    return () => clearTimeout(timer)
  }, [user, studyData, statsData])

  async function signIn() {
    if (busy) return
    setBusy(true)
    setAuthError('')
    try {
      const res = await signInWithGoogle()
      if (res.openedExternal) setNeedsExternalBrowser(true)
      if (res.error) setAuthError(res.error)
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    if (busy) return
    setBusy(true)
    setAuthError('')
    try {
      await signOutAccount()
    } finally {
      setBusy(false)
    }
  }

  async function syncNow() {
    if (!user) {
      await signIn()
      return
    }
    await writeCloud(user, latestStudy.current, latestStats.current).catch(() => {})
  }

  const standaloneUrl = typeof window !== 'undefined' ? window.location.href : ''

  return {
    user,
    ready,
    busy,
    syncState,
    authError,
    needsExternalBrowser,
    standaloneUrl,
    signIn,
    signOut,
    syncNow,
  }
}

export type Account = ReturnType<typeof useAccount>
