import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { USER_DEMO } from '@/mockData';
import { COLORS, ui } from '@/theme';

export default function ProfilScreen() {
  const [pseudo, setPseudo] = useState(USER_DEMO.pseudo);
  const [email, setEmail] = useState(USER_DEMO.email);
  const [editing, setEditing] = useState(false);

  return (
    <SafeAreaView style={ui.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        {editing ? (
          <View style={styles.form}>
            <Text style={ui.title}>Modifier</Text>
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
            <Pressable style={ui.btnPrimary} onPress={() => setEditing(false)}>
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
              <Pressable style={styles.logoutBtn} onPress={() => router.replace('/')}>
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
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 32,
  },
  header: {
    alignItems: 'center',
    gap: 6,
  },
  pseudo: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '700',
  },
  email: {
    color: COLORS.muted,
    fontSize: 14,
  },
  actions: {
    gap: 12,
  },
  form: {
    gap: 14,
  },
  logoutBtn: {
    backgroundColor: '#2a151b',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutText: {
    color: COLORS.red,
    fontSize: 15,
    fontWeight: '700',
  },
});
