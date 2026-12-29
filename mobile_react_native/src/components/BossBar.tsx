import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '@/theme';

type BossBarProps = {
  nom: string;
  pvActuels: number;
  pvMax: number;
  finale?: boolean;
};

export function BossBar({ nom, pvActuels, pvMax, finale = false }: BossBarProps) {
  const pct = pvMax > 0 ? Math.round((pvActuels / pvMax) * 100) : 0;
  const color = finale ? COLORS.gold : COLORS.red;

  return (
    <View style={styles.wrap}>
      <View style={styles.top}>
        <Text style={[styles.nom, { color }]}>{nom}</Text>
        <Text style={styles.hp}>{pvActuels}/{pvMax} PV</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nom: {
    fontSize: 13,
    fontWeight: '700',
  },
  hp: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  track: {
    height: 6,
    backgroundColor: COLORS.card,
    borderRadius: 99,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 99,
  },
});
