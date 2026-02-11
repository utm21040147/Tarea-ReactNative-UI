import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { CustomButton } from '../components/CustomButton';

/**
 * DetailsScreen component.
 * Displays a welcome message using the data passed from the previous screen.
 * * @returns {JSX.Element} The rendered Details screen.
 */
export default function DetailsScreen() {
  const router = useRouter();
  
  /**
   * Retrieves route parameters.
   * We expect 'userName' to be passed from the Home screen.
   */
  const params = useLocalSearchParams();
  const { userName } = params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de Detalles</Text>
      
      <Image 
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.text}>¡Bienvenido, {userName}!</Text>
      
      <View style={styles.buttonContainer}>
        <CustomButton 
          title="Volver atrás" 
          onPress={() => router.back()} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 20,
    color: '#333',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  }
});