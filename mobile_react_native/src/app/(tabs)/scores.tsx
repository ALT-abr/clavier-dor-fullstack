import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SCORES_DEMO } from '@/mockData';
import { COLORS, ui } from '@/theme';

export default function ScoresScreen() {
  const podium = [SCORES_DEMO[1], SCORES_DEMO[0], SCORES_DEMO[2]].filter(Boolean);

  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.title}>Scores</Text>

        <View style={styles.podium}>
          {podium.map((item) => {
            const isFirst = item.rang === 1;
            const lineColor =
              item.rang === 1 ? COLORS.gold : item.rang === 2 ? '#cbd5e1' : '#d97706';

            return (
              <View
                key={item.rang}
                style={[
                  styles.podiumItem,
                  { borderBottomColor: lineColor },
                  isFirst && styles.firstItem,
                ]}
              >
                <Text style={[styles.rank, { color: lineColor }]}>#{item.rang}</Text>
                <Text style={styles.player} numberOfLines={1}>{item.joueur}</Text>
                <Text style={[styles.score, isFirst && { color: COLORS.gold }]}>
                  {item.score}
                </Text>
              </View>
            );
          })}
        </View>

        <View style={styles.list}>
          {SCORES_DEMO.map((item, idx) => (
            <View
              key={item.rang}
              style={[
                styles.row,
                idx > 0 && styles.rowBorder,
                item.moi && styles.myRow,
              ]}
            >
              <Text style={styles.rowRank}>#{item.rang}</Text>
              <Text style={styles.rowName} numberOfLines={1}>{item.joueur}</Text>
              <Text style={styles.rowStage} numberOfLines={1}>{item.etape}</Text>
              <Text style={styles.rowScore}>{item.score} pts</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  podium: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 14,
    paddingTop: 12,
    paddingBottom: 6,
  },
  podiumItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingBottom: 10,
    borderBottomWidth: 2,
  },
  firstItem: {
    marginBottom: 16,
  },
  rank: {
    fontWeight: '700',
    fontSize: 13,
  },
  player: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 14,
  },
  score: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 16,
  },
  list: {
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    gap: 12,
  },
  rowBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  myRow: {
    backgroundColor: 'rgba(229, 185, 76, 0.12)',
    borderRadius: 8,
  },
  rowRank: {
    color: COLORS.gold,
    fontWeight: '700',
    width: 28,
  },
  rowName: {
    flex: 1,
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 14,
  },
  rowStage: {
    color: COLORS.muted,
    fontSize: 12,
    maxWidth: 95,
  },
  rowScore: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 13,
    minWidth: 62,
    textAlign: 'right',
  },
});
