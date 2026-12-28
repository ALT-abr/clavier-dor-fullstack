import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { RoleCard } from '@/components/RoleCard';
import { ROLES, USER_DEMO } from '@/mockData';
import { COLORS, ui } from '@/theme';

export default function NouvellePartieScreen() {
  const [nomJoueur, setNomJoueur] = useState(USER_DEMO.pseudo);
  const [role, setRole] = useState<string>(ROLES[0].code);

  return (
    <SafeAreaView style={ui.screen}>
      <ScrollView contentContainerStyle={ui.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>← Retour</Text>
        </Pressable>

        <Text style={ui.title}>Nouvelle partie</Text>

        <View>
          <Text style={ui.label}>Nom du joueur</Text>
          <TextInput
            style={ui.input}
            value={nomJoueur}
            onChangeText={setNomJoueur}
            placeholder="Nom du joueur"
            placeholderTextColor={COLORS.muted}
          />
        </View>

        <View style={styles.rolesWrap}>
          <Text style={ui.label}>Rôle (1 Joker 50/50 inclus)</Text>
          <View style={styles.rolesGrid}>
            {ROLES.map((item) => (
              <RoleCard
                key={item.code}
                nom={item.nom}
                bonus={item.bonus}
                selected={role === item.code}
                onPress={() => setRole(item.code)}
              />
            ))}
          </View>
        </View>

        <Pressable style={ui.btnPrimary} onPress={() => router.replace('/jouer')}>
          <Text style={ui.btnPrimaryText}>Lancer</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  back: {
    color: COLORS.muted,
    fontSize: 14,
  },
  rolesWrap: {
    gap: 6,
  },
  rolesGrid: {
    gap: 10,
  },
});
