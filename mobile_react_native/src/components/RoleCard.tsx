import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, ui } from '@/theme';

type RoleCardProps = {
  nom: string;
  bonus: string;
  selected: boolean;
  onPress: () => void;
};

export function RoleCard({ nom, bonus, selected, onPress }: RoleCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        ui.card,
        styles.card,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.nom}>{nom}</Text>
      <Text style={styles.bonus}>{bonus}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selected: {
    borderColor: COLORS.gold,
    backgroundColor: 'rgba(229, 185, 76, 0.1)',
  },
  pressed: {
    opacity: 0.85,
  },
  nom: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  bonus: {
    color: COLORS.cyan,
    fontSize: 12,
    fontWeight: '600',
  },
});
