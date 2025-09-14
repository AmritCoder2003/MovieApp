import { ID, Query } from "appwrite";
import { databases } from "./appwrite";

// Types
export interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

export interface TrendingMovie {
  $id: string;
  searchTerm: string;
  movie_id: string;
  title: string;
  count: number;
  poster_url: string;
  $createdAt: string;
  $updatedAt: string;
}

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;

/**
 * Increment search count if a record exists for this search term,
 * otherwise create a new record.
 */
export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const existing = await databases.listDocuments(DATABASE_ID, TABLE_ID, [
      Query.equal("searchTerm", query),
    ]);

    if (existing.documents.length > 0) {
      const doc = existing.documents[0];
      await databases.updateDocument(DATABASE_ID, TABLE_ID, doc.$id, {
        count: (doc.count ?? 0) + 1,
      });
    } else {
      await databases.createDocument(DATABASE_ID, TABLE_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        title: movie.title,
        count: 1,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      });
    }
    //console.log("Search count updated");
  } catch (error) {
    console.error("Error updating search count:", error);
    throw error;
  }
};

/**
 * Get top 5 trending movies sorted by count desc
 */
export const getTrendingMovies = async (): Promise<TrendingMovie[] | undefined> => {
  try {
    const result = await databases.listDocuments(DATABASE_ID, TABLE_ID, [
      Query.limit(5),
      Query.orderDesc("count"),
    ]);

    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    return undefined;
  }
};
