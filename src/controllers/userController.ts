import { Request, Response } from 'express';
import { User } from '../models/user';

// Récupérer tous les utilisateurs
export const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] } // Exclure le mot de passe de la réponse
        });
        res.status(200).json(users);
    } catch (error) {
        console.error('Erreur lors de la récupération des utilisateurs:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des utilisateurs' });
    }
};

// Récupérer un utilisateur par ID
export const getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'ID invalide' });
            return;
        }

        const user = await User.findByPk(id, {
            attributes: { exclude: ['password'] }
        });

        if (!user) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
        }

        res.status(200).json(user);
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération de l\'utilisateur' });
    }
};

// Créer un nouvel utilisateur
export const createUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { username, email, password } = req.body;

        // Validation des champs requis
        if (!username || !email || !password) {
            res.status(400).json({ error: 'Les champs username, email et password sont requis' });
            return;
        }

        // Vérifier si l'email existe déjà
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            res.status(409).json({ error: 'Cet email est déjà utilisé' });
            return;
        }

        const user = await User.create({
            username,
            email,
            password // En production, il faudrait hasher le mot de passe avec bcrypt
        } as any);

        // Retourner l'utilisateur sans le mot de passe
        const userResponse = user.toJSON();
        const { password: _, ...userWithoutPassword } = userResponse;
        res.status(201).json(userWithoutPassword);
    } catch (error: any) {
        console.error('Erreur lors de la création de l\'utilisateur:', error);
        if (error.name === 'SequelizeValidationError') {
            res.status(400).json({ error: 'Données invalides', details: error.errors });
        } else {
            res.status(500).json({ error: 'Erreur serveur lors de la création de l\'utilisateur' });
        }
    }
};

// Mettre à jour un utilisateur
export const updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'ID invalide' });
            return;
        }

        const { username, email, password } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
        }

        // Vérifier si l'email est modifié et s'il existe déjà
        if (email && email !== user.email) {
            const existingUser = await User.findOne({ where: { email } });
            if (existingUser) {
                res.status(409).json({ error: 'Cet email est déjà utilisé' });
                return;
            }
        }

        // Mettre à jour les champs fournis
        if (username) user.username = username;
        if (email) user.email = email;
        if (password) user.password = password; // En production, hasher le mot de passe

        await user.save();

        // Retourner l'utilisateur sans le mot de passe
        const userResponse = user.toJSON();
        const { password: _, ...userWithoutPassword } = userResponse;
        res.status(200).json(userWithoutPassword);
    } catch (error: any) {
        console.error('Erreur lors de la mise à jour de l\'utilisateur:', error);
        if (error.name === 'SequelizeValidationError') {
            res.status(400).json({ error: 'Données invalides', details: error.errors });
        } else {
            res.status(500).json({ error: 'Erreur serveur lors de la mise à jour de l\'utilisateur' });
        }
    }
};

// Supprimer un utilisateur
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'ID invalide' });
            return;
        }

        const user = await User.findByPk(id);

        if (!user) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
        }

        await user.destroy();
        res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression de l\'utilisateur:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la suppression de l\'utilisateur' });
    }
};
