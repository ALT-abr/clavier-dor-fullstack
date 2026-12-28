import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { EtapeCard } from '@/components/EtapeCard';
import { ETAPES, USER_DEMO } from '@/mockData';
import { COLORS, ui } from '@/theme';

export default function AccueilScreen() {
  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={ui.content}>
        <Text style={ui.brand}>Clavier d'Or</Text>

        <View style={styles.statsRow}>
          <View style={[ui.card, styles.statBox]}>
            <Text style={styles.statLabel}>Parties</Text>
            <Text style={[styles.statVal, { color: COLORS.cyan }]}>{USER_DEMO.parties}</Text>
          </View>
          <View style={[ui.card, styles.statBox]}>
            <Text style={styles.statLabel}>Claviers d'Or</Text>
            <Text style={[styles.statVal, { color: COLORS.green }]}>{USER_DEMO.claviersDor}</Text>
          </View>
          <View style={[ui.card, styles.statBox]}>
            <Text style={styles.statLabel}>Record</Text>
            <Text style={[styles.statVal, { color: COLORS.gold }]}>{USER_DEMO.record}</Text>
          </View>
        </View>

        <Pressable style={ui.btnPrimary} onPress={() => router.push('/nouvelle-partie')}>
          <Text style={ui.btnPrimaryText}>Nouvelle partie</Text>
        </Pressable>

        <View style={styles.list}>
          {ETAPES.map((e) => (
            <EtapeCard
              key={e.id}
              tag={e.tag}
              titre={e.titre}
              meta={e.meta}
              type={e.type}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    gap: 4,
  },
  statLabel: {
    color: COLORS.muted,
    fontSize: 11,
    textTransform: 'uppercase',
  },
  statVal: {
    fontSize: 18,
    fontWeight: '700',
  },
  list: {
    gap: 10,
  },
});
