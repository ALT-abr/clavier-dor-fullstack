import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { COLORS, ui } from '@/theme';

type ResultatPartieProps = {
  victoire: boolean;
  nomJoueur: string;
  score: number;
  detail: string;
};

export function ResultatPartie({ victoire, nomJoueur, score, detail }: ResultatPartieProps) {
  return (
    <View style={[ui.card, styles.card, { borderColor: victoire ? COLORS.gold : COLORS.red }]}>
      <Text style={[ui.brand, { color: victoire ? COLORS.gold : COLORS.red }]}>
        {victoire ? "CLAVIER D'OR" : 'FIN DE PARTIE'}
      </Text>
      <Text style={ui.title}>{victoire ? `Victoire, ${nomJoueur} !` : 'Plus de PV'}</Text>
      <Text style={styles.score}>{score} pts</Text>
      <Text style={styles.detail}>{detail}</Text>

      <View style={styles.actions}>
        <Pressable
          style={ui.btnPrimary}
          onPress={() => router.replace(victoire ? '/(tabs)/scores' : '/nouvelle-partie')}
        >
          <Text style={ui.btnPrimaryText}>{victoire ? 'Scores' : 'Rejouer'}</Text>
        </Pressable>
        <Pressable
          style={ui.btnSecondary}
          onPress={() => router.replace(victoire ? '/nouvelle-partie' : '/(tabs)/historique')}
        >
          <Text style={ui.btnSecondaryText}>{victoire ? 'Nouvelle partie' : 'Historique'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: 24,
    gap: 10,
    marginTop: 24,
  },
  score: {
    color: COLORS.gold,
    fontSize: 30,
    fontWeight: '700',
  },
  detail: {
    color: COLORS.muted,
    fontSize: 14,
  },
  actions: {
    width: '100%',
    gap: 10,
    marginTop: 12,
  },
});
