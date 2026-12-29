import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { api, clearSession, getToken, getUser, setSession } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { User } from '@/types';

export default function ProfilScreen() {
  const [pseudo, setPseudo] = useState(getUser()?.pseudo ?? '');
  const [email, setEmail] = useState(getUser()?.email ?? '');
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (!getToken()) {
        router.replace('/');
        return;
      }
      api.get<{ user: User }>('/me').then((res) => {
        setPseudo(res.user.pseudo);
        setEmail(res.user.email);
      }).catch(() => {});
    }, [])
  );

  async function enregistrer() {
    setError('');
    try {
      const res = await api.put<{ token: string; user: User }>('/me', {
        pseudo: pseudo.trim(),
        email: email.trim(),
      });
      setSession(res.token, res.user);
      setEditing(false);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  function deconnecter() {
    clearSession();
    router.replace('/');
  }

  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        {editing ? (
          <View style={styles.form}>
            <Text style={ui.title}>Modifier</Text>
            {!!error && <Text style={ui.error}>{error}</Text>}

            <View>
              <Text style={ui.label}>Nom de joueur</Text>
              <TextInput style={ui.input} value={pseudo} onChangeText={setPseudo} />
            </View>
            <View>
              <Text style={ui.label}>E-mail</Text>
              <TextInput
                style={ui.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <Pressable style={ui.btnPrimary} onPress={enregistrer}>
              <Text style={ui.btnPrimaryText}>Enregistrer</Text>
            </Pressable>
            <Pressable style={ui.btnSecondary} onPress={() => setEditing(false)}>
              <Text style={ui.btnSecondaryText}>Annuler</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.header}>
              <Text style={styles.pseudo}>{pseudo}</Text>
              <Text style={styles.email}>{email}</Text>
            </View>

            <View style={styles.actions}>
              <Pressable style={ui.btnPrimary} onPress={() => setEditing(true)}>
                <Text style={ui.btnPrimaryText}>Modifier</Text>
              </Pressable>
              <Pressable style={styles.logoutBtn} onPress={deconnecter}>
                <Text style={styles.logoutText}>Déconnexion</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 32 },
  header: { alignItems: 'center', gap: 6 },
  pseudo: { color: COLORS.text, fontSize: 24, fontWeight: '700' },
  email: { color: COLORS.muted, fontSize: 14 },
  actions: { gap: 12 },
  form: { gap: 14 },
  logoutBtn: { backgroundColor: '#2a151b', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  logoutText: { color: COLORS.red, fontSize: 15, fontWeight: '700' },
});
