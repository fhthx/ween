import { ExtensionStorage } from '@bacons/apple-targets';
import { logIntake } from './intakeLogService';
import type { Substance } from '../types';

const APP_GROUP = 'group.com.fhthx.ween';
const SNAPSHOT_KEY = 'widgetSnapshot';
const PENDING_LOGS_KEY = 'pendingIntakeLogs';

const storage = new ExtensionStorage(APP_GROUP);

interface PendingIntakeLog {
  id: string;
  substanceId: string;
  loggedAt: string;
}

/** Pushes the substances the widget should render as quick-log buttons. Call after any substance edit. */
export function pushWidgetSnapshot(substances: Pick<Substance, 'id' | 'name'>[]) {
  storage.set(
    SNAPSHOT_KEY,
    substances.map((s) => ({ id: s.id, name: s.name }))
  );
  ExtensionStorage.reloadWidget();
}

/**
 * Drains intake entries logged from the widget (written by LogIntakeIntent.swift) and
 * persists them to Firestore. Call on app foreground.
 */
export async function drainPendingWidgetLogs(uid: string) {
  const raw = storage.get(PENDING_LOGS_KEY);
  if (!raw) return;

  const pending: PendingIntakeLog[] = JSON.parse(raw);
  for (const entry of pending) {
    await logIntake(uid, {
      substanceId: entry.substanceId,
      amount: 1,
      unit: 'dose',
      loggedAt: new Date(entry.loggedAt),
      source: 'widget',
    });
  }

  storage.remove(PENDING_LOGS_KEY);
}
