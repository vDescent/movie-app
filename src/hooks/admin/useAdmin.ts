"use client";

import {useEffect, useState} from 'react'
import { db } from '@/lib/firebase/Init';
import { setDoc, collection, serverTimestamp, getDoc, doc, orderBy, onSnapshot,query, deleteDoc} from 'firebase/firestore';
import ProtectedAdminRoute from '@/utils/ProtectedAdminRoute';
import { MovieType } from '../../types/admin/MovieType';
import { SearchMovieType } from '../../types/admin/SearchMovieType';

export default function useAdmin(){
    const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;
    const [keyword, setKeyword] = useState("");
    const [movies, setMovies] = useState<SearchMovieType[]>([]);
    const [movieList, setMovieList] = useState<MovieType[]>([]);
    const [form, setForm] = useState({
        imdbID:"",
        title:"",
        rating:"",
        genre:"",
        duration:"",
        releaseYear:"",
        actors:"",
        plot:"",
        image:"",
    })

}