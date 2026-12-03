import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase/Init";
import { FilmCardType } from "../types/film/FilmCardType";

export const getAllFilmForFilmCard = async () => {
  try {
    const movieCollectionRef = collection(db, "movie-list");
    const movieSnapshot = await getDocs(movieCollectionRef);
    const movieData : FilmCardType[] = [];
    // let i =0;

    movieSnapshot.forEach((doc) => {
      const { title, imdbID, image, rating } = doc.data();
      // console.log(`logged: `,doc.data().title, doc.data().imdbID, doc.data().image, doc.data().rating);

      movieData.push({
        // doc.data().title
        // ...doc.data()
        title, imdbID, image, rating
      });

      // i++;
      
    });
    // console.log(`i:`,i);
    
    // console.log(`log movie data: `,movieData);

    return movieData;
  } catch (error) {
    console.error("Error getting films:", error);
    throw error;
  }
};