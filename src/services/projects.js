import { profile } from '../data/profile'

// Ponto único para trocar por uma chamada à API do GitHub futuramente.
export function getProjectsProfile() { return { url: profile.github } }
