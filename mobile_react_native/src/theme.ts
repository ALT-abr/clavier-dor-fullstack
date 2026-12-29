import { StyleSheet } from 'react-native';

export const COLORS = {
  bg: '#0b1120',
  card: '#131c31',
  border: '#26324d',
  gold: '#e5b94c',
  cyan: '#38bdf8',
  green: '#34d399',
  red: '#f87171',
  text: '#f1f5f9',
  muted: '#94a3b8',
};

export const ui = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  brand: {
    color: COLORS.gold,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '700',
  },
  label: {
    color: COLORS.muted,
    fontSize: 13,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 15,
  },
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
  },
  btnPrimary: {
    backgroundColor: COLORS.gold,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnPrimaryText: {
    color: COLORS.bg,
    fontSize: 15,
    fontWeight: '700',
  },
  btnSecondary: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  btnSecondaryText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },
  link: {
    color: COLORS.gold,
    fontWeight: '600',
  },
  error: {
    color: COLORS.red,
    fontSize: 13,
    textAlign: 'center',
  },
  empty: {
    color: COLORS.muted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
  },
});
