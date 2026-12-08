import { generateToken } from '../utils/token-generator.js';

const default_user = {
    id: 1,
    email: "admin@gmail.com",
    password: "123456"
}

export const loginService = (email, password) => {
    if (email === default_user.email && password === default_user.password) {
        const user = { id: default_user.id, email: default_user.email };
        const token = generateToken(user);
        return token;
    } else {
        return null; // Devuelve null si las credenciales son incorrectas
    }
}