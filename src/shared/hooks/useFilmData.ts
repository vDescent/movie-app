// import { useEffect, useState } from "react";
// import GetFilmCardData from "../services/GetFilmCardData";

// export default function useFilmCardData(){
//     // eslint
//     // const [actors, setActors] = useState<string | null>(null);
//     const [actors] = useState<string | null>(null);
//     // eslint
//     // const [duration, setDuration] = useState<string | null>(null);
//     const [duration] = useState<string | null>(null);
//     // eslint
//     // const [genre, setGenre] = useState<string | null>(null);
//     const [genre] = useState<string | null>(null);
//     // eslint
//     // const [image, setImage] = useState<string | null>(null);
//     const [image] = useState<string | null>(null);
//     // eslint
//     // const [plot, setPlot] = useState<string | null>(null);
//     const [plot] = useState<string | null>(null);
//     // eslint
//     // const [rating, setRating] = useState<string | null>(null);
//     const [rating] = useState<string | null>(null);
//     // eslint
//     // const [releaseYear, setReleaseYear] = useState<string | null>(null);
//     const [releaseYear] = useState<string | null>(null);
//     // eslint
//     // const [title, setTitle] = useState<string | null>(null);
//     const [title] = useState<string | null>(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(()=>{
//         try{
//             const { movieIdList, movieDataList } = await GetFilmCardData()
//         } catch (error){
//             console.error(`Failed to fetch movies: `, error);
//         } finally { 
//             setLoading(false);
//         }

//     })

    
//     // console.log(`ID list from usefilmdata: `,movieIdList);
//     console.log(`Data list from usefilmdata: `,movieDataList);

//     // const { actors, duration, genre, image, plot, rating, releaseYear, title } = movieDataList[0];

//     // console.log(`actor, ${actors}`);

//     movieDataList.forEach(element => {
//         // console.log(movieDataList);
        
//         const { actors, duration, genre, image, plot, rating, releaseYear, title } = element;

//         console.log(`Title: `,title);
//         console.log(`Actors: `,actors);
//         console.log(`Duration: `,duration);
        
//         // setActorsRes(actors);

//     });

//     // console.log(actorsRes);
    

//     return { actors, duration, genre, image, plot, rating, releaseYear, title, loading}

// }