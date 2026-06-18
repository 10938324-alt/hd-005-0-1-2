import { INITIAL_TOOLS } from '../constants/toolOptions';

const STORAGE_KEY = 'community-tool-board:v1';
const COMMUNITY_KEY = 'community-tool-board:community';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeTools(value) {
  return Array.isArray(value) ? value : clone(INITIAL_TOOLS);
}

export function loadTools() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeTools(JSON.parse(raw)) : clone(INITIAL_TOOLS);
  } catch {
    return clone(INITIAL_TOOLS);
  }
}

export function saveTools(tools) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeTools(tools)));
}

export function resetTools() {
  const tools = clone(INITIAL_TOOLS);
  saveTools(tools);
  return tools;
}

export function loadSelectedCommunity() {
  try {
    const raw = localStorage.getItem(COMMUNITY_KEY);
    return raw || 'all';
  } catch {
    return 'all';
  }
}

export function saveSelectedCommunity(community) {
  localStorage.setItem(COMMUNITY_KEY, String(community || 'all'));
}
