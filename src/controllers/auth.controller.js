import { loginService } from '../services/auth.services.js';

export async function login(req, res) {
    try {
        const { email, password } = req.body;
        
        // Validación básica del body (Error 400)
        if (!email || !password) {
            return res.status(400).json({ message: "Email y contraseña son requeridos" });
        }

        const token = loginService(email, password);

        if (token) {
            res.status(200).json({ token });
        } else {
            // Error 401 si las credenciales no coinciden
            res.status(401).json({ message: "Credenciales inválidas" });
        }
    } catch (error) {
        console.log("ERROR EN LOGIN", error);
        res.status(500).json({ message: "Error interno" });
    }
}