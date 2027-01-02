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

export default function ConnexionScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function seConnecter() {
    setError('');
    setLoading(true);
    try {
      const res = await api.post<{ token: string; user: User }>('/auth/login', {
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
          <Text style={[ui.brand, styles.brandBig]}>Clavier d'Or</Text>
          <Text style={[ui.title, styles.titleBig]}>Connexion</Text>

          {!!error && <Text style={ui.error}>{error}</Text>}

          <View style={styles.form}>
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

            <Pressable style={ui.btnPrimary} disabled={loading} onPress={seConnecter}>
              <Text style={ui.btnPrimaryText}>{loading ? '...' : 'Se connecter'}</Text>
            </Pressable>
          </View>

          <Pressable onPress={() => router.push('/inscription')}>
            <Text style={styles.footer}>
              Pas de compte ? <Text style={[ui.link, { color: COLORS.cyan }]}>S'inscrire</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 14 },
  brandBig: { textAlign: 'center', fontSize: 15 },
  titleBig: { textAlign: 'center', fontSize: 28 },
  form: { gap: 14, marginTop: 8 },
  footer: { color: COLORS.muted, textAlign: 'center', marginTop: 8, fontSize: 14 },
});
