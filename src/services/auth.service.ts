import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as userModel from '../models/user.model.js';
import { User } from '../models/user.model.js';

//  Registro de Usuario
export const registerUser = async (user: User): Promise<User> => {
   
    const hashedPassword = await bcrypt.hash(user.password, 10);

    
    const newUser = await userModel.createUser({
        ...user,
        password: hashedPassword
    });

    return newUser;
};


export const loginUser = async (email: string, passwordRaw: string) => {
   
    const user = await userModel.findUserByEmail(email);
    
    if (!user) {
        return null; 
    }

    const isPasswordValid = await bcrypt.compare(passwordRaw, user.password);
    
    if (!isPasswordValid) {
        return null; 
    }

    const token = jwt.sign(
        { 
            id: user.id, 
            email: user.email, 
            role: user.role 
        },
        process.env.JWT_SECRET || 'secret_key', 
        { expiresIn: '2h' }
    );

   
    return { 
        token, 
        user: { 
            id: user.id, 
            firstName: user.firstName, 
            lastName: user.lastName, 
            email: user.email, 
            role: user.role 
        } 
    };
};