import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { COLORS, ui } from '@/theme';

export default function InscriptionScreen() {
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  return (
    <SafeAreaView style={ui.screen}>
      <View style={styles.center}>
        <Text style={[ui.brand, styles.brandBig, { color: COLORS.cyan }]}>Clavier d'Or</Text>
        <Text style={[ui.title, styles.titleBig]}>Inscription</Text>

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
            onPress={() => router.replace('/(tabs)/accueil')}
          >
            <Text style={ui.btnPrimaryText}>S'inscrire</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => router.back()}>
          <Text style={styles.footer}>
            Déjà un compte ? <Text style={[ui.link, { color: COLORS.gold }]}>Se connecter</Text>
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
    gap: 12,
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
    gap: 12,
    marginTop: 6,
  },
  footer: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 8,
    fontSize: 14,
  },
});
