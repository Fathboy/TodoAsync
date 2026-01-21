import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Checkbox from 'expo-checkbox';

type TodoItemProps = {
  text: string;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
};

export default function TodoItem({
  text,
  completed,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <View style={styles.card}>
      <Checkbox value={completed} onValueChange={onToggle} />

      <Text style={[styles.text, completed && styles.done]}>
        {text}
      </Text>

      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  done: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  delete: {
    color: '#EF4444',
    fontSize: 18,
    marginLeft: 10,
  },
});
