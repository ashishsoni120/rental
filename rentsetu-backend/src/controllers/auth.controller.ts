import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { supabase } from '../config/supabase';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

export const signup = async (req: Request, res: Response) => {
    try {
        const { email, password, full_name, phone, role = 'customer', ...otherData } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const db = supabase;
        if (!db) {
            return res.status(503).json({ error: 'Database service unavailable' });
        }

        // Check if user exists directly in DB to avoid Supabase Auth rate limits
        const { data: existingUsers, error: searchError } = await db
            .from('users')
            .select('id')
            .eq('email', email);

        if (existingUsers && existingUsers.length > 0) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const { data: newUser, error: createError } = await db
            .from('users')
            .insert({
                email,
                password_hash: hashedPassword,
                full_name,
                phone,
                role,
                ...otherData
            })
            .select()
            .single();

        if (createError) {
            console.error('Create user error:', createError);
            return res.status(500).json({ error: 'Failed to create user account' });
        }

        // Generate token
        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, role: newUser.role },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User created successfully',
            user: newUser,
            token
        });

    } catch (error: any) {
        console.error('Signup error:', error);
        res.status(500).json({ error: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const db = supabase;
        if (!db) {
            return res.status(503).json({ error: 'Database service unavailable' });
        }

        // Find user
        const { data: user, error: searchError } = await db
            .from('users')
            .select('*')
            .eq('email', email)
            .single();

        if (searchError || !user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Check password
        if (!user.password_hash) {
            // Legacy user without password (from Supabase Auth)?
            return res.status(400).json({ error: 'Please reset your password' });
        }

        const validPassword = await bcrypt.compare(password, user.password_hash);

        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Generate token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Don't send hash back
        delete user.password_hash;

        res.json({
            message: 'Login successful',
            user,
            token
        });

    } catch (error: any) {
        console.error('Login error:', error);
        res.status(500).json({ error: error.message });
    }
};
