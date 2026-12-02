'use client';

import { useState } from "react";
import { validateLoginForm } from "../validation/loginValidation";
import { loginUser } from "../services/loginUser";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";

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

            router.replace('/');
        // eslint
        } catch (error : unknown) {
            if(error instanceof FirebaseError && error.code === 'auth/invalid-credential'){
                setAuthError('Email atau password salah');
            } else {
                setAuthError('Terjadi kesalahan. Silahkan coba lagi.');
            }
            // console.error(error);
            
            // alert(`Error Message: ${error}`)
        } finally {
            setIsLoading(false);
        }
    };

    return{email, password, validateErrors, isLoading, authError, setAuthError, setEmail, setPassword, handleLogin};
}