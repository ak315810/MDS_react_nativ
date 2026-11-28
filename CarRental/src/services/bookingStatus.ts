import { SyncStatus } from './syncTypes';

export type BadgeStatus = 'confirmed' | 'queued' | 'failed'| 'cancelled';

export function toBadgeStatus(status: SyncStatus): BadgeStatus {
  if (status === 'confirmed') return 'confirmed';
  if (status === 'failed' || status === 'cancelled') return status;
  return 'queued';
}
