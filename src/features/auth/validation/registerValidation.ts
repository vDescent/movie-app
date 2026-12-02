import { RegisterFormType } from "@/shared/types/RegisterFormType";

// type RegisterForm = {
//     name: string;
//     email: string;
//     password: string;
//     confirmPassword: string
// };

// export type RegisterErrors = {
//     name: string;
//     email: string;
//     password: string;
//     confirmPassword: string
// }

export function validateRegisterForm({name, email, password, confirmPassword}: RegisterFormType){
    
    const errors: RegisterFormType = {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    }


    if(name === ''){
        errors.name = 'This field must be filled';
    } else if(name.length < 6){
        errors.name = 'Name must be more than 6 letters';
    }

    if(email === ''){
        errors.email = 'This field must be filled';
    } else if(email.split('@')[0].length < 6){
        errors.email = 'Email (before @) must be more than 6 letters';
    } else if(!email.includes('@')){
        errors.email = 'This section must contain @ ex: example@gmail.com'
    } 

    if(password === ''){
        errors.password = 'This field must be filled';
    } else if(password.length < 6){
        errors.password = 'Name must be more than 6 letters';
    }

    if(confirmPassword === ''){
        errors.confirmPassword = 'This field must be filled';
    } else if(confirmPassword.length < 6){
        errors.confirmPassword = 'Name must be more than 6 letters';
    } else if(confirmPassword !== password){
        errors.confirmPassword = 'Password and Confirm Password must be same'
    }

    return errors;

}