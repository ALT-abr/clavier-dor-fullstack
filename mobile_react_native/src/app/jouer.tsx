import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ReponseCard } from '@/components/ReponseCard';
import { QUESTION_DEMO } from '@/mockData';
import { COLORS, ui } from '@/theme';

export default function JouerScreen() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [jokerRestant, setJokerRestant] = useState(1);
  const [eliminees, setEliminees] = useState<number[]>([]);

  const activerJoker = () => {
    if (jokerRestant <= 0) return;
    setJokerRestant(0);
    setEliminees([1, 4]);
  };

  return (
    <SafeAreaView style={ui.screen}>
      <ScrollView contentContainerStyle={ui.content}>
        <View style={styles.hud}>
          <Text style={styles.stage}>
            {QUESTION_DEMO.etape} • {QUESTION_DEMO.numero}/{QUESTION_DEMO.total}
          </Text>
          <View style={styles.hudRight}>
            <Text style={styles.pv}>♥♥♥</Text>
            <Text style={styles.score}>264 pts</Text>
            <Pressable style={styles.saveBtn} onPress={() => router.replace('/(tabs)/historique')}>
              <Text style={styles.saveText}>Quitter</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.badge}>{QUESTION_DEMO.categorie}</Text>
        <Text style={styles.question}>{QUESTION_DEMO.texte}</Text>

        <View style={styles.codeBox}>
          <Text style={styles.code}>{QUESTION_DEMO.code}</Text>
        </View>

        <View style={styles.answers}>
          {QUESTION_DEMO.reponses.map((rep) => (
            <ReponseCard
              key={rep.id}
              numero={rep.id}
              texte={rep.texte}
              selected={selectedId === rep.id}
              eliminee={eliminees.includes(rep.id)}
              onPress={() => setSelectedId(rep.id)}
            />
          ))}
        </View>

        <View style={styles.bottomBar}>
          <Text style={styles.roleText}>Cyber-Architecte</Text>
          <Pressable
            disabled={jokerRestant <= 0}
            onPress={activerJoker}
            style={[styles.jokerBtn, jokerRestant <= 0 && styles.jokerOff]}
          >
            <Text style={styles.jokerText}>Joker 50/50 ({jokerRestant})</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hud: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stage: {
    color: COLORS.cyan,
    fontWeight: '700',
    fontSize: 13,
  },
  hudRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pv: {
    color: COLORS.red,
    fontSize: 15,
  },
  score: {
    color: COLORS.gold,
    fontWeight: '700',
    fontSize: 13,
  },
  saveBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  saveText: {
    color: COLORS.muted,
    fontSize: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    color: COLORS.cyan,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: '700',
  },
  question: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '700',
    lineHeight: 26,
  },
  codeBox: {
    backgroundColor: '#070c18',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.cyan,
    borderRadius: 10,
    padding: 14,
  },
  code: {
    color: '#e2e8f0',
    fontFamily: 'monospace',
    fontSize: 13,
    lineHeight: 20,
  },
  answers: {
    gap: 10,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 14,
    marginTop: 4,
  },
  roleText: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  jokerBtn: {
    backgroundColor: COLORS.gold,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  },
  jokerOff: {
    opacity: 0.4,
  },
  jokerText: {
    color: COLORS.bg,
    fontWeight: '700',
    fontSize: 13,
  },
});
