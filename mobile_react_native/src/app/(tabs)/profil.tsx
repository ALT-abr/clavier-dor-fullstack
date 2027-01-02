import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { api, clearSession, getToken, getUser } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { User } from '@/types';

export default function ProfilScreen() {
  const [pseudo, setPseudo] = useState(getUser()?.pseudo ?? '');
  const [email, setEmail] = useState(getUser()?.email ?? '');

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

  function deconnecter() {
    clearSession();
    router.replace('/');
  }

  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.pseudo}>{pseudo}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.logoutBtn} onPress={deconnecter}>
            <Text style={styles.logoutText}>Déconnexion</Text>
          </Pressable>
        </View>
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
  logoutBtn: { backgroundColor: '#2a151b', borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  logoutText: { color: COLORS.red, fontSize: 15, fontWeight: '700' },
});
