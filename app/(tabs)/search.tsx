import { View, Image, Text, ActivityIndicator, FlatList } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";
import { useEffect, useState } from "react";
import { updateSearchCount } from "@/services/metrics";

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const {
    data: movies,
    loading,
    error,
    refetch: loadMovies,
    reset,
  } = useFetch<Movie[]>(() => fetchMovies({ query: searchQuery }), false);

  useEffect(() => {
  const timeoutId = setTimeout(() => {
    if (searchQuery.trim()) {
      loadMovies();
    } else {
      reset();
    }
  }, 500);

  return () => clearTimeout(timeoutId);
}, [searchQuery]);

useEffect(() => {
  if (movies && movies.length > 0 && searchQuery.trim()) {
    updateSearchCount(searchQuery, movies[0]);
  }
}, [movies]);



  if (loading) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white">{error?.message}</Text>
      </View>
    );
  }
  return (
    <View className="flex-1 bg-black">
      <Image source={images.bg} className="flex-1 absolute w-full z-0" />
      <FlatList
        data={movies ?? []}
        keyExtractor={(item, index) => item.id?.toString() ?? index.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "center",
          gap: 16,
          marginVertical: 16,
        }}
        renderItem={({ item }) => <MovieCard {...item} />}
        className="px-5"
        scrollEnabled={true}
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20 items-center">
              <Image source={icons.logo} className="w-12 h-10 " />
            </View>
            <View className="my-5">
              <SearchBar
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
                placeholder="Search movies..."
              />
              {loading && (
                <ActivityIndicator
                  size="large"
                  color="#0000ff"
                  className="my-3"
                />
              )}
              {error && (
                <Text
                  className="text-red-500
              px-5 my-3"
                >
                  {error && (
                    <Text className="text-white">
                      {(error as Error).message}
                    </Text>
                  )}
                </Text>
              )}

              {!loading &&
                !error &&
                searchQuery.trim() &&
                (movies?.length ?? 0) > 0 && (
                  <Text className="text-xl text-white font-bold">
                    Search Results for{" "}
                    <Text className="text-accent">{searchQuery}</Text>
                  </Text>
                )}
            </View>
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-500">
                {searchQuery.trim()
                  ? "No movies found"
                  : "Start typing to search for movies"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}
