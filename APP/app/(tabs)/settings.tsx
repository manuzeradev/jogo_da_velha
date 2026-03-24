import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useGameContext } from '../../context/GameContext';

const AVAILABLE_COLORS = [
  '#FF3B30', // Vermelho
  '#007AFF', // Azul
  '#34C759', // Verde
  '#FF9500', // Laranja
  '#AF52DE', // Roxo
  '#333333', // Preto/Cinza escuro
];

export default function SettingsScreen() {
  const { colorX, setColorX, colorO, setColorO } = useGameContext();

  const renderColorOptions = (currentSelected: string, onSelect: (color: string) => void) => {
    return (
      <View style={styles.colorRow}>
        {AVAILABLE_COLORS.map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorCircle,
              { backgroundColor: color },
              currentSelected === color && styles.selectedCircle,
            ]}
            onPress={() => onSelect(color)}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Personalizar Cores</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cor do Jogador X</Text>
        {renderColorOptions(colorX, setColorX)}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cor do Jogador O</Text>
        {renderColorOptions(colorO, setColorO)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
    marginTop: 20,
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  colorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCircle: {
    borderColor: '#000',
    transform: [{ scale: 1.1 }],
  },
});
