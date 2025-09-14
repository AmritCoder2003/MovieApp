import { View, Image, Text, ActivityIndicator, FlatList } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import { useRouter } from "expo-router";
import MovieCard from "@/components/MovieCard";
import { getTrendingMovies } from "@/services/metrics";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  const router = useRouter();

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(getTrendingMovies); // remove false to auto-fetch

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: "" }));

  if (moviesLoading || trendingLoading) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (moviesError || trendingError) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white">
          {moviesError?.message || trendingError?.message}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <Image
        source={images.bg}
        style={{ position: "absolute", width: "100%", height: "100%" }}
      />

      <FlatList
        data={movies}
        keyExtractor={(item, index) => item.id?.toString() ?? index.toString()}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 20,
          paddingRight: 5,
          marginBottom: 10,
        }}
        ListHeaderComponent={
          <View>
            <Image
              source={icons.logo}
              className="w-12 h-10 mt-20 mb-5 mx-auto"
            />

            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for a movie"
              value=""
              onChangeText={() => {}}
            />

            {trendingMovies && trendingMovies.length > 0 && (
              <View className="mt-10">
                <Text className="text-lg text-white font-bold mb-3">
                  Trending Movies
                </Text>
                <FlatList
                  data={trendingMovies}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item, index) =>
                    item.movie_id?.toString() ??
                    item.$id?.toString() ??
                    index.toString()
                  }
                  className="mb-3 mt-3"
                  contentContainerStyle={{ gap: 26 }}
                  renderItem={({ item, index }) => (
                    <View style={{ width: 120 }}>
                      <Image
                        source={{ uri: item.poster_url }}
                        className="w-full h-40 rounded-lg"
                        resizeMode="cover"
                      />
                      <MaskedView
                        style={{
                          position: "absolute",
                          top: 5,
                          left: 5,
                          width: 30,
                          height: 30,
                        }}
                        maskElement={
                          <Text
                            style={{
                              fontSize: 25,
                              fontWeight: "900",
                              color: "black",
                              textAlign: "center",
                            }}
                          >
                            #{index + 1}
                          </Text>
                        }
                      >
                        <LinearGradient
                          colors={["#f9fdf9ff", "#f0f9f2ff"]}
                          style={{ flex: 1, borderRadius: 6 }}
                        />
                      </MaskedView>
                      <Text
                        className="text-white text-xs mt-2"
                        numberOfLines={1}
                      >
                        {item.title}
                      </Text>
                    </View>
                  )}
                />
              </View>
            )}

            <Text className="text-lg text-white font-bold mt-10 mb-3">
              Latest Movies
            </Text>
          </View>
        }
        renderItem={({ item }) => <MovieCard {...item} />}
        showsVerticalScrollIndicator={false}
        className="mt-2 pb-32"
      />
    </View>
  );
}
