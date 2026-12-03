import { LoginFormType } from "@/shared/types/LoginFormType";

// type LoginForm = {
//     email: string;
//     password: string;
// }

// export type LoginErrors = {
//     email: string; 
//     password: string;
// }

export function validateLoginForm({email, password}: LoginFormType){
    const errors: LoginFormType = {
        email:'',
        password:'',
    };

    if(email === ''){
        errors.email = 'This field must be filled';
    } else if(email.length < 8){
        errors.email = 'Email must be more than 8 letters';
    } else if(!email.includes('@')){
        errors.email = 'This section must contain @ ex: example@gmail.com'
    } else if(email.split('@')[0].length < 6){
        errors.email = 'Email (before @) must be more than 6 letters';
    }

    if(password === ''){
        errors.password = 'This field must be filled';
    }

    return errors;
}