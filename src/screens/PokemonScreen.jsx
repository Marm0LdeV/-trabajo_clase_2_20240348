import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";

// importamos los componentes PokemonCard, CustomButton y CustomInput
import PokemonCard from "../components/PokemonCard";
import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInput";

// importamos el hook que obtiene datos desde la API externa de Retool (GET)
import usePokemonData from "../hooks/UsePokemonData";
import styles from "../styles/globalStyle";

const PokemonScreen = () => {
  const { pokemonData, loading, loadMorePokemon } = usePokemonData();
  const [searchQuery, setSearchQuery] = useState("");

  // filtrar por nombre del empleado
  const filteredData = pokemonData.filter((item) =>
    item.name ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) : false
  );

  return (
    <View style={styles.workersContainer || styles.container}>
      <Text style={styles.workersTitle || styles.title}>API Externa (GET)</Text>

      <Text style={styles.description}>
        Esta pantalla consume datos en tiempo real desde una API externa usando fetch GET.
        Puedes filtrar por nombre y cargar más registros con el botón.
      </Text>

      {/* Input para filtrar */}
      <CustomInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Buscar por nombre..."
      />

      {loading && pokemonData.length === 0 ? (
        <Text style={styles.loadingText}>Cargando datos...</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <PokemonCard key={item.id} pokemon={item} />
            ))
          ) : (
            <Text style={styles.emptyText}>No se encontraron resultados.</Text>
          )}

          {loading && (
            <Text style={styles.loadingText}>Cargando más...</Text>
          )}
        </ScrollView>
      )}

      <CustomButton
        title="Cargar más registros"
        onPress={loadMorePokemon}
      />
    </View>
  );
};

export default PokemonScreen;
