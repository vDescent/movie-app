// import CustomPopUp from '@/shared/components/CustomPopUp';
// import Link from 'next/link';
'use client';

import LoadingSpinner from '@/shared/components/LoadingSpinner';
import { useRegister } from '../../../features/auth/hooks/useRegister';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {

    // eslint disable
    // const { name, email, password, confirmPassword, validateErrors, showSuccessPopUp, isLoading, setName, setEmail, setPassword, setConfirmPassword, setShowSuccessPopUp,handleRegister} = useRegister();
    const { name, email, password, confirmPassword, validateErrors, isLoading, setName, setEmail, setPassword, setConfirmPassword, handleRegister} = useRegister();
    const router = useRouter();
    
    return (    
        <div  className='flex justify-center items-center flex-col min-h-screen m-2'>
            <div className='flex flex-col gap-4 bg-surface hover:bg-surface-hover p-10 border-primary-text border-1 rounded-xl'>
                <h1 className='text-2xl font-bold text-primary-text self-center'>WatchVault</h1>
                {/* <p className='text-primary-text self-center'>Collection of your favorite movie</p> */}
                <h1 className='text-2xl font-bold text-primary-text self-center'>Register</h1>
                <div>
                    <input className='bg-background text-primary-text p-2 pl-4 placeholder-primary-text border-border border-1 rounded-lg w-full' 
                    placeholder='Your name' type="text" name='name' value={name} onChange={(e)=> setName(e.target.value)}/>
                    {validateErrors.name &&(
                        <p className='text-negative m-0'>{validateErrors.name}</p>
                    )}
                </div>

                <div>
                    <input className='bg-background text-primary-text p-2 pl-4 placeholder-primary-text border-border border-1 rounded-lg w-full' 
                    placeholder='Your Email'
                    type="text" name='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
                    {validateErrors.email &&(
                        <p className='text-negative m-1'>{validateErrors.email}</p>
                    )}
                </div>
                {/* <h3 className='m-0 text-2xl text-primary-text'>Email</h3> */}
                {/* <h3 style={{margin:'0'}}>Password</h3> */}

                <div>
                    <input className='bg-background text-primary-text p-2 pl-4 placeholder-primary-text border-border border-1 rounded-lg w-full'
                    placeholder='Your Password'
                    type="password" name='password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    {validateErrors.password &&(
                        <p className='text-negative m-1'>{validateErrors.password}</p>
                    )}
                </div>
                {/* <h3 style={{margin:'0'}}>Confirm Password</h3> */}
                <div>
                    <input className='bg-background text-primary-text p-2 pl-4 placeholder-primary-text border-border border-1 rounded-lg w-full'
                    placeholder='Confirm Password'
                    type="password" name='confirmPassword' value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}/>
                    {validateErrors.confirmPassword &&(
                        <p className='text-negative m-1'>{validateErrors.confirmPassword}</p>
                    )}
                </div>
                <button 
                className='bg-primary-text text-background rounded-xl font-thin w-full p-2 self-center hover:bg-accent hover:cursor-pointer hover:text-primary-text hover:border-primary-text disabled:opacity-50 disabled:cursor-not-allowed'
                disabled={isLoading}
                onClick={handleRegister}>Register</button>
                <p className='text-primary-text text-center'>Already have account ? <button className='text-accent hover:text-positive-text-hover hover:cursor-pointer' onClick={()=> router.replace('/auth/login')} >Go to Login Page</button></p>
            </div>
            
            {isLoading &&(
                <div className='fixed inset-0 bg-black/50 z-50 flex justify-center items-center'>
                    <LoadingSpinner/>
                </div>
            )}
        </div>
    )
}