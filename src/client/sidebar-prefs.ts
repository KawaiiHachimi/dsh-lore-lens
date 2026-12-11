/** Shared visibility of the plugin's left and right sidebar entries. */
import type { Settings } from '../shared/types.js';
import { rpc } from './api.js';
import { readLocal, writeLocal } from './inbox/reading-state.js';

export interface SidebarEntries {
  left: boolean;
  right: boolean;
}

const cached = readLocal<Partial<SidebarEntries>>('sidebar-entries', {});
let current: SidebarEntries = {
  left: cached.left !== false,
  right: cached.right !== false,
};
const listeners = new Set<() => void>();

export function sidebarEntries(): SidebarEntries {
  return current;
}

export function subscribeSidebarEntries(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setSidebarEntries(patch: Partial<Settings>): void {
  const left = typeof patch.showLeftEntry === 'boolean' ? patch.showLeftEntry : current.left;
  const right = typeof patch.showRightEntry === 'boolean' ? patch.showRightEntry : current.right;
  if (left === current.left && right === current.right) return;
  current = { left, right };
  writeLocal('sidebar-entries', current);
  for (const listener of listeners) listener();
}

export async function loadSidebarEntries(): Promise<void> {
  try {
    const value = await rpc<{ settings: Settings }>('bootstrap');
    if (value?.settings) setSidebarEntries(value.settings);
  } catch {
    // Keep the default visible entries when bootstrap fails.
  }
}
