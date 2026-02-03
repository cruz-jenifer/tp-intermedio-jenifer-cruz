import bcrypt from 'bcrypt';
import * as userModel from '../models/user.model.js';

export const register = async (user: userModel.User): Promise<number> => {
const hashedPassword = await bcrypt.hash(user.password, 10);

const newUser = {
...user,
password: hashedPassword
};

const userId = await userModel.createUser(newUser);

return userId;
};