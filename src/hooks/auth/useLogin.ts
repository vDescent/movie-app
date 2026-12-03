'use client';

import { useState } from "react";
import { validateLoginForm } from "@/validation/auth/loginValidation";
import { loginUser } from "@/services/auth/loginUser";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import { collection, doc, getDoc } from "firebase/firestore";
import { db, auth } from "@/lib/firebase/Init";

export function useLogin(){
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [authError, setAuthError] = useState('');

    const [validateErrors, setValidateErrors] = useState({
        email:'',
        password:'',
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async ()=>{
        // 1. validate form
        const errors = validateLoginForm({email, password});
        setValidateErrors(errors);

        // 2. check whether there is an error
        const hasError = Object.values(errors).some((error) => error !== '');

        if(hasError){
            return;
        }

        // 3. login firebase services
        try{
            setIsLoading(true);
            setAuthError('');
            
            await loginUser({email, password});

            // alert('Login success');

            // bisa direfactor menjadi roleCheck.ts
            const user = auth.currentUser;

            if(!user){
                throw new Error("User not found");
            }

            const userRef = doc(db, "users", user.uid);
            const userSnapshot = await getDoc(userRef);

            if(!userSnapshot.exists()){
                throw new Error("User data not found");
                // router.replace('/auth/login');
            } else if(userSnapshot.data().role === 'admin'){
                router.replace('/admin');
            } else {
                router.replace('/');
            }

        // eslint
        } catch (error : unknown) {
            if(error instanceof FirebaseError && error.code === 'auth/invalid-credential'){
                setAuthError('Either email or password is invalid');
            } else {
                setAuthError('Problems occured, please try again');
            }
            // console.error(error);
            
            // alert(`Error Message: ${error}`)
        } finally {
            setIsLoading(false);
        }
    };

    return{email, password, validateErrors, isLoading, authError, setAuthError, setEmail, setPassword, handleLogin};
}