import React, { useState } from "react";
import { View, FlatList, Text } from "react-native";
// importamos los componentes CustomCard y CustomInput
import CustomCard from "../components/CustomCard";
import CustomInput from "../components/CustomInput";
// importamos el hook useCustomData que se encargará de obtener la información de los empleados desde la API
import useCustomData from "../hooks/UseCustomData";
// importamos los estilos globales
import styles from "../styles/globalStyle";

const WorkersScreen = () => {
  // utilizamos el hook useCustomData para obtener la información de los empleados y el estado de loading
  const { workerData, loading } = useCustomData();
  // estado para filtrar por nombre del empleado
  const [searchQuery, setSearchQuery] = useState("");

  // filtrar la lista de empleados por nombre
  const filteredWorkers = workerData.filter((worker) =>
    worker.name ? worker.name.toLowerCase().includes(searchQuery.toLowerCase()) : false
  );

  return (
    <View style={styles.workersContainer || styles.container}>
      <Text style={styles.workersTitle || styles.title}>Lista de Empleados</Text>

      <Text style={styles.description}>
        En esta pantalla estamos mostrando la lista de empleados utilizando el
        componente FlatList de React Native. Cada empleado se representa
        mediante un CustomCard que muestra su nombre, trabajo y fecha de inicio.
      </Text>

      {/* Componente CustomInput para realizar búsqueda/filtro por nombre */}
      <CustomInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Buscar empleado por nombre..."
      />

      <FlatList
        data={filteredWorkers}
        renderItem={({ item }) => <CustomCard worker={item} />}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No se encontraron empleados con ese nombre.</Text>
        }
      />
    </View>
  );
};

export default WorkersScreen;
