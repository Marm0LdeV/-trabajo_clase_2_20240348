import React from "react";
import { Text, View } from "react-native";
import styles from "../styles/globalStyle";

// PokemonCard muestra datos de la API externa de Retool
// Los datos tienen: id, name, work, work_since
const PokemonCard = ({ pokemon }) => {
  return (
    <View style={styles.pokemonCard || styles.card}>
      <Text style={styles.number}>ID #{pokemon.id}</Text>
      <Text style={styles.name}>{pokemon.name}</Text>
      <Text style={styles.work}>Área: {pokemon.work}</Text>
      <Text style={styles.work_since}>Desde: {pokemon.work_since}</Text>
    </View>
  );
};

export default PokemonCard;
