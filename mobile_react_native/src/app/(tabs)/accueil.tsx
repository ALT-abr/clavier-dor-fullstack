import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { EtapeCard } from '@/components/EtapeCard';
import { api, getToken } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { Etape, UserStats } from '@/types';

export default function AccueilScreen() {
  const [stats, setStats] = useState<UserStats>({ parties_jouees: 0, claviers_dor: 0, meilleur_score: 0 });
  const [etapes, setEtapes] = useState<Etape[]>([]);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (!getToken()) {
        router.replace('/');
        return;
      }

      async function charger() {
        try {
          setError('');
          const [me, list] = await Promise.all([
            api.get<{ stats: UserStats }>('/me'),
            api.get<{ etapes: Etape[] }>('/etapes'),
          ]);
          setStats(me.stats);
          setEtapes(list.etapes);
        } catch (e) {
          setError((e as Error).message);
        }
      }
      charger();
    }, [])
  );

  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.brand}>Clavier d'Or</Text>
        {!!error && <Text style={ui.error}>{error}</Text>}

        <View style={styles.statsRow}>
          <View style={[ui.card, styles.statBox]}>
            <Text style={styles.statLabel}>Parties</Text>
            <Text style={[styles.statVal, { color: COLORS.cyan }]}>{stats.parties_jouees}</Text>
          </View>
          <View style={[ui.card, styles.statBox]}>
            <Text style={styles.statLabel}>Claviers d'Or</Text>
            <Text style={[styles.statVal, { color: COLORS.green }]}>{stats.claviers_dor}</Text>
          </View>
          <View style={[ui.card, styles.statBox]}>
            <Text style={styles.statLabel}>Record</Text>
            <Text style={[styles.statVal, { color: COLORS.gold }]}>{stats.meilleur_score}</Text>
          </View>
        </View>

        <Pressable style={ui.btnPrimary} onPress={() => router.push('/nouvelle-partie')}>
          <Text style={ui.btnPrimaryText}>Nouvelle partie</Text>
        </Pressable>

        <View style={styles.list}>
          {etapes.map((e) => (
            <EtapeCard
              key={e.id}
              tag={e.tag}
              titre={e.titre}
              type={e.type}
              meta={
                e.boss_pv
                  ? `${e.boss_pv} PV • +${e.points_par_question} pts`
                  : `${e.nb_questions} Q • +${e.points_par_question} pts`
              }
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: { flex: 1, gap: 4 },
  statLabel: { color: COLORS.muted, fontSize: 11, textTransform: 'uppercase' },
  statVal: { fontSize: 18, fontWeight: '700' },
  list: { gap: 10 },
});
