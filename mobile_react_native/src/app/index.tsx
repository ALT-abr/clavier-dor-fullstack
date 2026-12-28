import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { COLORS, ui } from '@/theme';

export default function ConnexionScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={ui.screen}>
      <View style={styles.center}>
        <Text style={[ui.brand, styles.brandBig]}>Clavier d'Or</Text>
        <Text style={[ui.title, styles.titleBig]}>Connexion</Text>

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

          <Pressable style={ui.btnPrimary} onPress={() => router.replace('/(tabs)/accueil')}>
            <Text style={ui.btnPrimaryText}>Se connecter</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => router.push('/inscription')}>
          <Text style={styles.footer}>
            Pas de compte ? <Text style={[ui.link, { color: COLORS.cyan }]}>S'inscrire</Text>
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 14,
  },
  brandBig: {
    textAlign: 'center',
    fontSize: 12,
  },
  titleBig: {
    textAlign: 'center',
    fontSize: 35,
  },
  form: {
    gap: 14,
    marginTop: 8,
  },
  footer: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 8,
    fontSize: 14,
  },
});
