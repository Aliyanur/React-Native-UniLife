import { useApp } from '../context/AppContext';
export const palette = { light: { bg: '#F5F6FA', surface: '#FFFFFF', text: '#171923', muted: '#777C8B', line: '#E8EAF0', primary: '#5B5FEF', soft: '#EEEEFF', green: '#168A68', red: '#D94A59', amber: '#B87818' }, dark: { bg: '#101116', surface: '#1A1C24', text: '#F4F4F8', muted: '#A0A2AE', line: '#30323D', primary: '#898BFF', soft: '#292A46', green: '#55C9A0', red: '#FF7886', amber: '#E6B15D' } };
export function useColors() { const { theme } = useApp(); return palette[theme.mode] || palette.light; }
