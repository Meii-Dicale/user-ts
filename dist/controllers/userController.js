"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getAllUsers = void 0;
const user_1 = require("../models/user");
// Récupérer tous les utilisateurs
const getAllUsers = async (_req, res) => {
    try {
        const users = await user_1.User.findAll({
            attributes: { exclude: ['password'] } // Exclure le mot de passe de la réponse
        });
        res.status(200).json(users);
    }
    catch (error) {
        console.error('Erreur lors de la récupération des utilisateurs:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération des utilisateurs' });
    }
};
exports.getAllUsers = getAllUsers;
// Récupérer un utilisateur par ID
const getUserById = async (req, res) => {
    try {
        const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'ID invalide' });
            return;
        }
        const user = await user_1.User.findByPk(id, {
            attributes: { exclude: ['password'] }
        });
        if (!user) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
        }
        res.status(200).json(user);
    }
    catch (error) {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la récupération de l\'utilisateur' });
    }
};
exports.getUserById = getUserById;
// Créer un nouvel utilisateur
const createUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        // Validation des champs requis
        if (!username || !email || !password) {
            res.status(400).json({ error: 'Les champs username, email et password sont requis' });
            return;
        }
        // Vérifier si l'email existe déjà
        const existingUser = await user_1.User.findOne({ where: { email } });
        if (existingUser) {
            res.status(409).json({ error: 'Cet email est déjà utilisé' });
            return;
        }
        const user = await user_1.User.create({
            username,
            email,
            password // En production, il faudrait hasher le mot de passe avec bcrypt
        });
        // Retourner l'utilisateur sans le mot de passe
        const userResponse = user.toJSON();
        const { password: _, ...userWithoutPassword } = userResponse;
        res.status(201).json(userWithoutPassword);
    }
    catch (error) {
        console.error('Erreur lors de la création de l\'utilisateur:', error);
        if (error.name === 'SequelizeValidationError') {
            res.status(400).json({ error: 'Données invalides', details: error.errors });
        }
        else {
            res.status(500).json({ error: 'Erreur serveur lors de la création de l\'utilisateur' });
        }
    }
};
exports.createUser = createUser;
// Mettre à jour un utilisateur
const updateUser = async (req, res) => {
    try {
        const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'ID invalide' });
            return;
        }
        const { username, email, password } = req.body;
        const user = await user_1.User.findByPk(id);
        if (!user) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
        }
        // Vérifier si l'email est modifié et s'il existe déjà
        if (email && email !== user.email) {
            const existingUser = await user_1.User.findOne({ where: { email } });
            if (existingUser) {
                res.status(409).json({ error: 'Cet email est déjà utilisé' });
                return;
            }
        }
        // Mettre à jour les champs fournis
        if (username)
            user.username = username;
        if (email)
            user.email = email;
        if (password)
            user.password = password; // En production, hasher le mot de passe
        await user.save();
        // Retourner l'utilisateur sans le mot de passe
        const userResponse = user.toJSON();
        const { password: _, ...userWithoutPassword } = userResponse;
        res.status(200).json(userWithoutPassword);
    }
    catch (error) {
        console.error('Erreur lors de la mise à jour de l\'utilisateur:', error);
        if (error.name === 'SequelizeValidationError') {
            res.status(400).json({ error: 'Données invalides', details: error.errors });
        }
        else {
            res.status(500).json({ error: 'Erreur serveur lors de la mise à jour de l\'utilisateur' });
        }
    }
};
exports.updateUser = updateUser;
// Supprimer un utilisateur
const deleteUser = async (req, res) => {
    try {
        const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const id = parseInt(idParam, 10);
        if (isNaN(id)) {
            res.status(400).json({ error: 'ID invalide' });
            return;
        }
        const user = await user_1.User.findByPk(id);
        if (!user) {
            res.status(404).json({ error: 'Utilisateur non trouvé' });
            return;
        }
        await user.destroy();
        res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
    }
    catch (error) {
        console.error('Erreur lors de la suppression de l\'utilisateur:', error);
        res.status(500).json({ error: 'Erreur serveur lors de la suppression de l\'utilisateur' });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=userController.js.map