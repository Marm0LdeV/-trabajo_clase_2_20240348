import { StyleSheet, Platform, StatusBar } from "react-native";

export const styles = StyleSheet.create({
  // App & General Layout Styles
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight || 0 : 50,
    backgroundColor: "#791010",
  },

  // WorkersScreen & PokemonScreen Layout
  workersContainer: {
    flex: 1,
    backgroundColor: "#791010",
    padding: 20,
  },
  pokemonContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  workersTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  pokemonTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight || 0 : 20,
    textAlign: "center",
  },
  description: {
    color: "#fff",
    fontSize: 15,
    marginBottom: 15,
    fontWeight: "600",
  },
  text: {
    fontSize: 15,
    color: "#444",
    marginBottom: 15,
  },
  loadingText: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
    color: "#333",
  },
  scrollContainer: {
    paddingBottom: 20,
  },

  // CustomInput Styles
  inputContainer: {
    marginBottom: 15,
  },
  input: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    color: "#333",
    borderWidth: 1,
    borderColor: "#ccc",
  },

  // Navigation Bar / Buttons for switching screens
  navContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#5a0b0b",
    gap: 10,
    marginBottom: 10,
  },
  navButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
  },
  navButtonActive: {
    backgroundColor: "#FFCB05",
  },
  navButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  navButtonTextActive: {
    color: "#791010",
    fontWeight: "bold",
    fontSize: 14,
  },
  emptyText: {
    color: "#FFCB05",
    fontSize: 15,
    textAlign: "center",
    marginTop: 20,
    fontStyle: "italic",
  },

  // CustomCard & PokemonCard Styles
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  pokemonCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  work: {
    fontSize: 16,
    marginBottom: 5,
  },
  work_since: {
    fontSize: 14,
    color: "#666",
  },
  imageContainer: {
    alignItems: "center",
  },
  image: {
    width: 120,
    height: 120,
    resizeMode: "contain",
  },
  number: {
    fontSize: 14,
    fontWeight: "600",
    color: "#888",
    marginTop: 8,
    textAlign: "center",
  },
  pokemonText: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },

  // CustomButton Styles
  button: {
    backgroundColor: "#FFCB05",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 15,
    marginBottom: 15,
  },
  buttonText: {
    color: "#3B4CCA",
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default styles;
