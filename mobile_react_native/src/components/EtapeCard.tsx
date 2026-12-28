import { StyleSheet, Text, View } from 'react-native';
import { COLORS, ui } from '@/theme';

type EtapeCardProps = {
  tag: string;
  titre: string;
  meta: string;
  type?: 'standard' | 'boss' | 'finale';
};

export function EtapeCard({ tag, titre, meta, type = 'standard' }: EtapeCardProps) {
  const isBoss = type === 'boss';
  const isFinale = type === 'finale';

  return (
    <View style={[ui.card, styles.row, isBoss && styles.boss, isFinale && styles.finale]}>
      <View>
        <Text style={[styles.tag, isBoss && { color: COLORS.red }, isFinale && { color: COLORS.gold }]}>
          {tag}
        </Text>
        <Text style={styles.titre}>{titre}</Text>
      </View>
      <Text style={styles.meta}>{meta}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  boss: {
    borderColor: 'rgba(248, 113, 113, 0.5)',
  },
  finale: {
    borderColor: 'rgba(229, 185, 76, 0.6)',
  },
  tag: {
    color: COLORS.cyan,
    fontSize: 11,
    fontWeight: '700',
  },
  titre: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  meta: {
    color: COLORS.muted,
    fontSize: 12,
  },
});
