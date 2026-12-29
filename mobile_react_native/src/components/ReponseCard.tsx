import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, ui } from '@/theme';

type ReponseCardProps = {
  numero: number;
  texte: string;
  selected?: boolean;
  eliminee?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

export function ReponseCard({
  numero,
  texte,
  selected = false,
  eliminee = false,
  disabled = false,
  onPress,
}: ReponseCardProps) {
  const isDisabled = eliminee || disabled;
  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        ui.card,
        styles.card,
        selected && styles.selected,
        eliminee && styles.disabled,
        pressed && !isDisabled && styles.pressed,
      ]}
    >
      <Text style={styles.num}>{numero}</Text>
      <Text style={[styles.texte, eliminee && styles.strike]}>{texte}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  selected: {
    borderColor: COLORS.cyan,
    backgroundColor: '#18233d',
  },
  disabled: {
    opacity: 0.32,
  },
  pressed: {
    opacity: 0.85,
  },
  num: {
    color: COLORS.cyan,
    fontWeight: '700',
    fontSize: 14,
    width: 22,
  },
  texte: {
    color: COLORS.text,
    fontSize: 14,
    flex: 1,
  },
  strike: {
    textDecorationLine: 'line-through',
  },
});
