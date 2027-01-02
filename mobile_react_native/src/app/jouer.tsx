import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { BossBar } from '@/components/BossBar';
import { ReponseCard } from '@/components/ReponseCard';
import { ResultatPartie } from '@/components/ResultatPartie';
import { api, getToken } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { PartieEtat, QuizFeedback } from '@/types';

export default function JouerScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [partie, setPartie] = useState<PartieEtat | null>(null);
  const [feedback, setFeedback] = useState<QuizFeedback | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!getToken()) {
      router.replace('/');
      return;
    }
    if (!id) {
      router.replace('/nouvelle-partie');
      return;
    }
    api
      .get<{ partie: PartieEtat }>(`/parties/${id}`)
      .then((res) => setPartie(res.partie))
      .catch((e) => setError((e as Error).message));
  }, [id]);

  async function repondre(reponseId: number) {
    if (!partie || busy) return;
    setBusy(true);
    setError('');
    try {
      const res = await api.post<{ feedback: QuizFeedback; partie: PartieEtat }>(
        `/parties/${partie.id}/repondre`,
        { reponse_id: reponseId }
      );
      setFeedback(res.feedback);
      setPartie(res.partie);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function activerJoker() {
    if (!partie || busy) return;
    setBusy(true);
    try {
      const res = await api.post<{ partie: PartieEtat }>(`/parties/${partie.id}/joker`);
      setPartie(res.partie);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function quitter() {
    if (partie?.statut === 'en_cours') {
      await api.post(`/parties/${partie.id}/sauvegarder`).catch(() => {});
    }
    router.replace('/(tabs)/historique');
  }

  if (!partie) {
    return (
      <SafeAreaView style={ui.screen}>
        <View style={styles.center}>
          {error ? <Text style={ui.error}>{error}</Text> : <ActivityIndicator color={COLORS.gold} />}
        </View>
      </SafeAreaView>
    );
  }

  const pv = '♥'.repeat(partie.pv_actuels) + '♡'.repeat(Math.max(0, partie.pv_max - partie.pv_actuels));
  const question = partie.question_courante;
  const isBoss = partie.etape.type !== 'standard';
  const jokerOff = busy || partie.jokers_restants <= 0 || Boolean(question?.joker_deja_utilise);

  return (
    <SafeAreaView style={ui.screen}>
      <ScrollView contentContainerStyle={ui.content}>
        {!!error && <Text style={ui.error}>{error}</Text>}

        {feedback && (
          <View style={[styles.feedback, { borderColor: feedback.est_correcte ? COLORS.green : COLORS.red }]}>
            <Text style={{ color: feedback.est_correcte ? COLORS.green : COLORS.red, fontWeight: '700' }}>
              {feedback.est_correcte
                ? `+${feedback.points_gagnes} pts${feedback.bonus_role_applique ? ` (Bonus rôle +${feedback.bonus_pct}%)` : ''}`
                : 'Mauvaise réponse (-1 PV)'}
              {feedback.boss_vaincu ? ' • Boss vaincu !' : feedback.etape_terminee ? ' • Étape validée !' : ''}
            </Text>
            {!feedback.est_correcte && feedback.bonne_reponse_texte && (
              <Text style={styles.feedbackAns}>Réponse : {feedback.bonne_reponse_texte}</Text>
            )}
            <Text style={styles.feedbackExp}>{feedback.explication}</Text>
          </View>
        )}

        {partie.statut !== 'en_cours' || !question ? (
          <ResultatPartie
            victoire={partie.statut === 'victoire'}
            nomJoueur={partie.nom_joueur}
            score={partie.score}
            detail={`${partie.etape.titre} • ${partie.role.nom}`}
          />
        ) : (
          <>
            <View style={styles.hud}>
              <Text style={[styles.stage, isBoss && { color: COLORS.red }]}>
                {partie.etape.tag} • {isBoss ? `${partie.etape.boss_pv_actuels} PV` : `${question.numero}/${question.total_etape}`}
              </Text>
              <View style={styles.hudRight}>
                <Text style={styles.pv}>{pv}</Text>
                <Text style={styles.score}>{partie.score} pts</Text>
                <Pressable style={styles.saveBtn} onPress={quitter}>
                  <Text style={styles.saveText}>Quitter</Text>
                </Pressable>
              </View>
            </View>

            {isBoss && partie.etape.boss_nom && partie.etape.boss_pv_max && (
              <BossBar
                nom={partie.etape.boss_nom}
                pvActuels={partie.etape.boss_pv_actuels ?? 0}
                pvMax={partie.etape.boss_pv_max}
                finale={partie.etape.type === 'finale'}
              />
            )}

            <Text style={styles.badge}>{question.categorie}</Text>
            <Text style={styles.question}>{question.texte}</Text>

            {!!question.code_snippet && (
              <View style={styles.codeBox}>
                <Text style={styles.code}>{question.code_snippet}</Text>
              </View>
            )}

            <View style={styles.answers}>
              {question.reponses.map((rep) => (
                <ReponseCard
                  key={rep.id}
                  numero={rep.position}
                  texte={rep.texte}
                  eliminee={rep.eliminee}
                  disabled={busy}
                  onPress={() => repondre(rep.id)}
                />
              ))}
            </View>

            <View style={styles.bottomBar}>
              <Text style={styles.roleText}>{partie.role.nom}</Text>
              <Pressable disabled={jokerOff} onPress={activerJoker} style={[styles.jokerBtn, jokerOff && styles.jokerOff]}>
                <Text style={styles.jokerText}>Joker 50/50 ({partie.jokers_restants})</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  hud: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stage: { color: COLORS.cyan, fontWeight: '700', fontSize: 13 },
  hudRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pv: { color: COLORS.red, fontSize: 15 },
  score: { color: COLORS.gold, fontWeight: '700', fontSize: 13 },
  saveBtn: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 5 },
  saveText: { color: COLORS.muted, fontSize: 12 },
  feedback: { backgroundColor: COLORS.card, borderWidth: 1, borderRadius: 10, padding: 12, gap: 4 },
  feedbackAns: { color: COLORS.text, fontSize: 13, fontWeight: '600' },
  feedbackExp: { color: COLORS.muted, fontSize: 12 },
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
  question: { color: COLORS.text, fontSize: 19, fontWeight: '700', lineHeight: 26 },
  codeBox: {
    backgroundColor: '#070c18',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.cyan,
    borderRadius: 10,
    padding: 14,
  },
  code: { color: '#e2e8f0', fontFamily: 'monospace', fontSize: 13, lineHeight: 20 },
  answers: { gap: 10 },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 14,
  },
  roleText: { color: COLORS.muted, fontSize: 13, fontWeight: '600' },
  jokerBtn: { backgroundColor: COLORS.gold, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8 },
  jokerOff: { opacity: 0.4 },
  jokerText: { color: COLORS.bg, fontWeight: '700', fontSize: 13 },
});
