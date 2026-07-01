import { prisma } from '../lib/prisma.js'
import bcrypt from 'bcrypt'
import { signToken } from '../lib/jwt.js'

export const register = async (req, res) => {
    try {
        const { name, username, password } = req.body

        const existingUser = await prisma.user.findUnique({
            where: { username }
        })

        if (existingUser) {
            return res.status(400).json({
                message: "Username sudah digunakan"
            })
        }

        const hash = await bcrypt.hash(password, 10)

        // Registrasi publik selalu menghasilkan role 'user'.
        // Role 'admin' hanya bisa diberikan oleh admin lain lewat endpoint update.
        await prisma.user.create({
            data: { name, username, password: hash, role: 'user' }
        })

        res.json({
            message: 'Register berhasil'
        })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

export const getAll = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, name: true, username: true, role: true }
        })
        res.json(users)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getById = async (req, res) => {
    try {
        const id = Number(req.params.id)
        const user = await prisma.user.findUnique({
            where: { id },
            select: { id: true, name: true, username: true, role: true, books: true, transactions: true }
        })

        if (!user) {
            return res.status(404).json({ message: 'User tidak ditemukan' })
        }

        res.json(user)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const update = async (req, res) => {
    try {
        const id = Number(req.params.id)
        const { name, username, password, role } = req.body

        let data = { name, username }

        if (password) {
            const hash = await bcrypt.hash(password, 10)
            data.password = hash
        }

        // Perubahan role (jadi admin/user) hanya boleh dilakukan oleh admin
        if (role && req.user?.role === 'admin') {
            data.role = role
        }

        const user = await prisma.user.update({
            where: { id },
            data
        })

        res.json({ message: 'User diupdate', data: { id: user.id, name: user.name, username: user.username, role: user.role } })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const remove = async (req, res) => {
    try {
        const id = Number(req.params.id)
        await prisma.user.delete({ where: { id } })
        res.json({ message: 'User dihapus' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


export const login = async (req, res) => {
    try {
        const { username, password } = req.body

        const user = await prisma.user.findUnique({
            where: { username }
        })

        if (!user) {
            return res.status(404).json({
                message: "User tidak ditemukan"
            })
        }

        const valid = await bcrypt.compare(password, user.password)

        if (!valid) {
            return res.status(401).json({
                message: "Password salah"
            })
        }

        const token = signToken({ id: user.id, role: user.role })

        res.json({
            message: "Login berhasil",
            data: {
                id: user.id,
                name: user.name,
                username: user.username,
                role: user.role
            },
            token
        })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}