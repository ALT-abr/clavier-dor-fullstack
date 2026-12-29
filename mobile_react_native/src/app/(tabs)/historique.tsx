import { Fragment, useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { PartieCard } from '@/components/PartieCard';
import { api, formatDateShort, getToken } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { PartieItem } from '@/types';

export default function HistoriqueScreen() {
  const [parties, setParties] = useState<PartieItem[]>([]);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (!getToken()) {
        router.replace('/');
        return;
      }

      api
        .get<{ parties: PartieItem[] }>('/parties')
        .then((res) => {
          setError('');
          setParties(res.parties);
        })
        .catch((e) => setError((e as Error).message));
    }, [])
  );

  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.title}>Historique</Text>
        {!!error && <Text style={ui.error}>{error}</Text>}

        {parties.length === 0 && !error ? (
          <Text style={ui.empty}>Aucune partie enregistrée.</Text>
        ) : (
          parties.map((p, index) => (
            <Fragment key={p.id}>
              {index > 0 && <View style={styles.hr} />}
              <PartieCard
                joueur={p.nom_joueur}
                role={p.role_nom}
                etape={p.etape_progression}
                score={p.score}
                date={formatDateShort(p.finished_at ?? p.updated_at)}
                statut={p.statut}
                onPress={
                  p.statut === 'en_cours'
                    ? () => router.push({ pathname: '/jouer', params: { id: String(p.id) } })
                    : undefined
                }
              />
            </Fragment>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hr: { height: 1, backgroundColor: COLORS.border },
});
