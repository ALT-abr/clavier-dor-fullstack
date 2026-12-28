import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '@/theme';

type PartieCardProps = {
  joueur: string;
  role: string;
  etape: string;
  score: number;
  date: string;
  statut: 'en_cours' | 'victoire' | 'defaite' | 'abandonnee';
  onPress?: () => void;
};

export function PartieCard({ joueur, role, etape, score, date, statut, onPress }: PartieCardProps) {
  const enCours = statut === 'en_cours';
  const barColor = enCours ? COLORS.gold : COLORS.green;
  const statusColor = statut === 'victoire' ? COLORS.green : COLORS.red;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.card,
        { borderLeftColor: barColor },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.line}>
        <Text style={styles.main} numberOfLines={1}>
          {joueur} <Text style={styles.role}>: {role}</Text>
        </Text>
        {enCours ? (
          <Text style={styles.resume}>Reprendre →</Text>
        ) : (
          <Text style={[styles.status, { color: statusColor }]}>
            {statut === 'victoire' ? "Clavier d'Or" : 'Terminée'}
          </Text>
        )}
      </View>

      <View style={styles.line}>
        <Text style={styles.etape}>Étape {etape}</Text>
        <Text style={styles.score}>{score} pts</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderLeftWidth: 3,
    paddingLeft: 12,
    paddingVertical: 8,
    gap: 8,
  },
  pressed: {
    opacity: 0.75,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  main: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  role: {
    color: COLORS.muted,
    fontWeight: '500',
  },
  date: {
    color: COLORS.muted,
    fontSize: 12,
  },
  etape: {
    color: COLORS.cyan,
    fontSize: 12,
    fontWeight: '600',
  },
  score: {
    color: COLORS.gold,
    fontSize: 14,
    fontWeight: '700',
  },
  resume: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: '700',
  },
  status: {
    fontSize: 12,
    fontWeight: '700',
  },
});
