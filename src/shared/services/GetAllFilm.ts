import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase/Init";

export const getAllFilm = async () => {
  try {
    const movieCollectionRef = collection(db, "movie-list");
    const movieSnapshot = await getDocs(movieCollectionRef);
    const movieData : object[] = [];

    movieSnapshot.forEach((doc) => {
      // console.log(doc.id, doc.data().title);

      movieData.push({
        ...doc.data()
      });
      
    });
    // console.log(movieData);

    return movieData;
  } catch (error) {
    console.error("Error getting films:", error);
    throw error;
  }
};