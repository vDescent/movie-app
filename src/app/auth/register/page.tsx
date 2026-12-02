'use client';

// import Link from 'next/link';
// import { useRegister } from '../../../features/auth/hooks/useRegister';
// import CustomPopUp from '@/shared/components/CustomPopUp';
import RegisterPage from "@/features/auth/components/RegisterPage";

export default function Register() {

    // eslint disable
    // const { name, email, password, confirmPassword, validateErrors, showSuccessPopUp, isLoading, setName, setEmail, setPassword, setConfirmPassword, setShowSuccessPopUp,handleRegister} = useRegister();
    // const { name, email, password, confirmPassword, validateErrors, showSuccessPopUp, isLoading, setName, setEmail, setPassword, setConfirmPassword, handleRegister} = useRegister();
    
    return (    
        // <div  className='flex justify-center items-center flex-col min-h-screen'>
            <RegisterPage />
        // </div>
    )
}