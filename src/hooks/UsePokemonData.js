// Hook para obtener datos de la API externa de Retool (misma fuente, pantalla diferente)
// https://retoolapi.dev/GH2Ivb/dataMovil

import { useEffect, useState } from "react";

const usePokemonData = () => {
    const [pokemonData, setPokemonData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const pageSize = 5;

    // función para obtener los datos paginados desde la API de Retool
    const fetchData = async (currentPage) => {
        try {
            setLoading(true);
            const response = await fetch(
                `https://retoolapi.dev/GH2Ivb/dataMovil?_page=${currentPage}&_limit=${pageSize}`
            );
            if (!response.ok) throw new Error("HTTP Error " + response.status);
            const jsonData = await response.json();

            if (currentPage === 1) {
                setPokemonData(jsonData);
            } else {
                // acumular resultados al cargar más
                setPokemonData((prev) => [...prev, ...jsonData]);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    // función para cargar más registros (siguiente página)
    const loadMorePokemon = () => {
        setPage((prevPage) => prevPage + 1);
    };

    useEffect(() => {
        fetchData(page);
    }, [page]);

    return { pokemonData, loading, loadMorePokemon };
};

export default usePokemonData;
