import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { RoleCard } from '@/components/RoleCard';
import { api, getToken, getUser } from '@/services/api';
import { COLORS, ui } from '@/theme';
import type { PartieEtat, Role } from '@/types';

export default function NouvellePartieScreen() {
  const [nomJoueur, setNomJoueur] = useState(getUser()?.pseudo ?? '');
  const [roles, setRoles] = useState<Role[]>([]);
  const [roleCode, setRoleCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/');
      return;
    }
    api
      .get<{ roles: Role[] }>('/roles')
      .then((res) => {
        setRoles(res.roles);
        if (res.roles[0]) setRoleCode(res.roles[0].code);
      })
      .catch((e) => setError((e as Error).message));
  }, []);

  async function lancer() {
    setError('');
    setLoading(true);
    try {
      const res = await api.post<{ partie: PartieEtat }>('/parties', {
        nom_joueur: nomJoueur.trim(),
        role_code: roleCode,
      });
      router.replace({ pathname: '/jouer', params: { id: String(res.partie.id) } });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={ui.screen}>
      <ScrollView contentContainerStyle={ui.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>← Retour</Text>
        </Pressable>

        <Text style={ui.title}>Nouvelle partie</Text>
        {!!error && <Text style={ui.error}>{error}</Text>}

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
            {roles.map((r) => (
              <RoleCard
                key={r.code}
                nom={r.nom}
                bonus={`+${r.bonus_points_pct}% ${r.bonus_categories === 'ALL' ? 'Partout' : r.bonus_categories}${r.pv_depart > 3 ? ` • ${r.pv_depart} PV` : ''}`}
                selected={roleCode === r.code}
                onPress={() => setRoleCode(r.code)}
              />
            ))}
          </View>
        </View>

        <Pressable style={ui.btnPrimary} disabled={loading || !roleCode} onPress={lancer}>
          <Text style={ui.btnPrimaryText}>{loading ? '...' : 'Lancer'}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  back: { color: COLORS.muted, fontSize: 14 },
  rolesWrap: { gap: 6 },
  rolesGrid: { gap: 10 },
});
