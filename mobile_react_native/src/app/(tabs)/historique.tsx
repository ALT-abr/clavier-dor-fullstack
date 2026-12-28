import { Fragment } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { PartieCard } from '@/components/PartieCard';
import { HISTORIQUE_DEMO } from '@/mockData';
import { COLORS, ui } from '@/theme';

export default function HistoriqueScreen() {
  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.title}>Historique</Text>

        {HISTORIQUE_DEMO.map((p, index) => (
          <Fragment key={p.id}>
            {index > 0 && <View style={styles.hr} />}
            <PartieCard
              joueur={p.joueur}
              role={p.role}
              etape={p.etape}
              score={p.score}
              date={p.date}
              statut={p.statut}
              onPress={p.statut === 'en_cours' ? () => router.push('/jouer') : undefined}
            />
          </Fragment>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hr: {
    height: 1,
    backgroundColor: COLORS.border,
  },
});
