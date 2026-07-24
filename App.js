import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import styles from './src/styles/globalStyle';

// importamos las pantallas
import WorkersScreen from './src/screens/WorkersScreen';
import PokemonScreen from './src/screens/PokemonScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('workers');

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.title}>Mi aplicación consumiendo datos desde una API</Text>

      {/* Botones de navegación tipo apartados */}
      <View style={styles.navContainer}>
        <TouchableOpacity
          style={[
            styles.navButton,
            currentScreen === 'workers' && styles.navButtonActive,
          ]}
          onPress={() => setCurrentScreen('workers')}
        >
          <Text
            style={
              currentScreen === 'workers'
                ? styles.navButtonTextActive
                : styles.navButtonText
            }
          >
            Empleados
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            currentScreen === 'pokemon' && styles.navButtonActive,
          ]}
          onPress={() => setCurrentScreen('pokemon')}
        >
          <Text
            style={
              currentScreen === 'pokemon'
                ? styles.navButtonTextActive
                : styles.navButtonText
            }
          >
            API Externa
          </Text>
        </TouchableOpacity>
      </View>

      {/* Renderizado condicional de pantallas */}
      {currentScreen === 'workers' ? <WorkersScreen /> : <PokemonScreen />}
    </View>
  );
}
