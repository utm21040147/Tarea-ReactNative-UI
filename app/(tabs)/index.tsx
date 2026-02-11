import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
// Importante: Usamos ../../ porque estamos dentro de la carpeta (tabs)
import { CustomButton } from '../../components/CustomButton';

/**
 * HomeScreen Component.
 * Main entry point with user input.
 */
export default function HomeScreen() {
  const router = useRouter();
  
  // Requisito: useState
  const [name, setName] = useState('');

  const handlePress = () => {
    if (name.trim() === '') {
      Alert.alert('Error', 'Por favor escribe tu nombre');
      return;
    }

    // Navegación con corrección de tipo
    router.push({
      pathname: "/details",
      params: { userName: name }
    } as any);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tarea React Native</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Tu Nombre:</Text>
        {/* Requisito: Input */}
        <TextInput
          style={styles.input}
          placeholder="Escribe aquí..."
          value={name}
          onChangeText={setName}
        />
      </View>

      <CustomButton 
        title="Ir a Detalles" 
        onPress={handlePress} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
  },
});