import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { api, setSession } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { User } from '@/types';

export default function InscriptionScreen() {
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function sInscrire() {
    setError('');
    if (password !== confirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post<{ token: string; user: User }>('/auth/register', {
        pseudo: pseudo.trim(),
        email: email.trim(),
        password,
      });
      setSession(res.token, res.user);
      router.replace('/(tabs)/accueil');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={ui.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.center}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={[ui.brand, styles.brandBig, { color: COLORS.cyan }]}>Clavier d'Or</Text>
          <Text style={[ui.title, styles.titleBig]}>Inscription</Text>

          {!!error && <Text style={ui.error}>{error}</Text>}

          <View style={styles.form}>
            <View>
              <Text style={ui.label}>Nom de joueur</Text>
              <TextInput
                style={ui.input}
                value={pseudo}
                onChangeText={setPseudo}
                placeholder="Pseudo"
                placeholderTextColor={COLORS.muted}
              />
            </View>

            <View>
              <Text style={ui.label}>E-mail</Text>
              <TextInput
                style={ui.input}
                value={email}
                onChangeText={setEmail}
                placeholder="joueur@exemple.com"
                placeholderTextColor={COLORS.muted}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View>
              <Text style={ui.label}>Mot de passe</Text>
              <TextInput
                style={ui.input}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={COLORS.muted}
                secureTextEntry
              />
            </View>

            <View>
              <Text style={ui.label}>Confirmer</Text>
              <TextInput
                style={ui.input}
                value={confirm}
                onChangeText={setConfirm}
                placeholder="••••••••"
                placeholderTextColor={COLORS.muted}
                secureTextEntry
              />
            </View>

            <Pressable
              style={[ui.btnPrimary, { backgroundColor: COLORS.cyan }]}
              disabled={loading}
              onPress={sInscrire}
            >
              <Text style={ui.btnPrimaryText}>{loading ? '...' : "S'inscrire"}</Text>
            </Pressable>
          </View>

          <Pressable onPress={() => router.back()}>
            <Text style={styles.footer}>
              Déjà un compte ? <Text style={[ui.link, { color: COLORS.gold }]}>Se connecter</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 12 },
  brandBig: { textAlign: 'center', fontSize: 15 },
  titleBig: { textAlign: 'center', fontSize: 28 },
  form: { gap: 12, marginTop: 6 },
  footer: { color: COLORS.muted, textAlign: 'center', marginTop: 8, fontSize: 14 },
});
