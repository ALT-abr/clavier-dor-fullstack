import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { api, getToken } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { ScoreItem } from '@/types';

export default function ScoresScreen() {
  const [scores, setScores] = useState<ScoreItem[]>([]);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (!getToken()) {
        router.replace('/');
        return;
      }

      api
        .get<{ scores: ScoreItem[] }>('/scores?limit=50')
        .then((res) => {
          setError('');
          setScores(res.scores);
        })
        .catch((e) => setError((e as Error).message));
    }, [])
  );

  const podium = [scores[1], scores[0], scores[2]].filter(Boolean);

  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.title}>Scores</Text>
        {!!error && <Text style={ui.error}>{error}</Text>}

        {scores.length === 0 && !error ? (
          <Text style={ui.empty}>Aucun score enregistré.</Text>
        ) : (
          <>
            <View style={styles.podium}>
              {podium.map((item) => {
                const isFirst = item.rang === 1;
                const lineColor = isFirst ? COLORS.gold : item.rang === 2 ? '#cbd5e1' : '#d97706';

                return (
                  <View
                    key={item.partie_id}
                    style={[styles.podiumItem, { borderBottomColor: lineColor }, isFirst && styles.firstItem]}
                  >
                    <Text style={[styles.rank, { color: lineColor }]}>#{item.rang}</Text>
                    <Text style={styles.player} numberOfLines={1}>{item.joueur}</Text>
                    <Text style={[styles.score, isFirst && { color: COLORS.gold }]}>{item.score}</Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.list}>
              {scores.map((item, idx) => (
                <View
                  key={item.partie_id}
                  style={[styles.row, idx > 0 && styles.rowBorder, item.est_moi && styles.myRow]}
                >
                  <Text style={styles.rowRank}>#{item.rang}</Text>
                  <Text style={styles.rowName} numberOfLines={1}>{item.joueur}</Text>
                  <Text style={styles.rowStage} numberOfLines={1}>{item.etape}</Text>
                  <Text style={styles.rowScore}>{item.score} pts</Text>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  podium: { flexDirection: 'row', alignItems: 'flex-end', gap: 14, paddingTop: 12, paddingBottom: 6 },
  podiumItem: { flex: 1, alignItems: 'center', gap: 4, paddingBottom: 10, borderBottomWidth: 2 },
  firstItem: { marginBottom: 16 },
  rank: { fontWeight: '700', fontSize: 13 },
  player: { color: COLORS.text, fontWeight: '700', fontSize: 14 },
  score: { color: COLORS.text, fontWeight: '700', fontSize: 16 },
  list: { marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 8, gap: 12 },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border },
  myRow: { backgroundColor: 'rgba(229, 185, 76, 0.12)', borderRadius: 8 },
  rowRank: { color: COLORS.gold, fontWeight: '700', width: 28 },
  rowName: { flex: 1, color: COLORS.text, fontWeight: '600', fontSize: 14 },
  rowStage: { color: COLORS.muted, fontSize: 12, maxWidth: 95 },
  rowScore: { color: COLORS.text, fontWeight: '700', fontSize: 13, minWidth: 62, textAlign: 'right' },
});
