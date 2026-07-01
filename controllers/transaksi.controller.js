import { prisma } from '../lib/prisma.js'

export const getAll = async (req, res) => {
    try {
        // Admin bisa melihat semua transaksi, user biasa hanya melihat transaksinya sendiri
        const where = req.user.role === 'admin' ? {} : { userId: req.user.id }

        const data = await prisma.transaction.findMany({
            where,
            include: {
                user: true,
                book: true
            }
        })
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getById = async (req, res) => {
    try {
        const id = Number(req.params.id)

        const transaksi = await prisma.transaction.findUnique({
            where: { id },
            include: {
                user: true,
                book: true
            }
        })

        if (!transaksi) {
            return res.status(404).json({ message: 'Transaksi tidak ditemukan' })
        }

        // User biasa hanya boleh melihat transaksi miliknya sendiri
        if (req.user.role !== 'admin' && transaksi.userId !== req.user.id) {
            return res.status(403).json({ message: 'Anda tidak memiliki akses ke transaksi ini' })
        }

        res.json(transaksi)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const create = async (req, res) => {
    try {
        const { bookId, qty } = req.body

        // userId selalu diambil dari token yang login (bukan dari body),
        // supaya user tidak bisa membuat transaksi atas nama user lain.
        const userId = req.user.id

        if (!bookId || !qty || qty < 1) {
            return res.status(400).json({ message: 'Buku dan qty wajib diisi' })
        }

        const book = await prisma.book.findUnique({
            where: { id: bookId }
        })

        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' })
        }

        if (book.stock < qty) {
            return res.status(400).json({ message: `Stok buku tidak mencukupi (sisa ${book.stock})` })
        }

        const total = book.price * qty

        // Buat transaksi sekaligus kurangi stok buku supaya stok selalu akurat
        const [transaksi] = await prisma.$transaction([
            prisma.transaction.create({
                data: { userId, bookId, qty, total }
            }),
            prisma.book.update({
                where: { id: bookId },
                data: { stock: { decrement: qty } }
            })
        ])

        res.status(201).json({ message: 'Pembelian berhasil', data: transaksi })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const remove = async (req, res) => {
    try {
        const id = Number(req.params.id)

        const transaksi = await prisma.transaction.findUnique({ where: { id } })

        if (!transaksi) {
            return res.status(404).json({ message: 'Transaksi tidak ditemukan' })
        }

        if (req.user.role !== 'admin' && transaksi.userId !== req.user.id) {
            return res.status(403).json({ message: 'Anda tidak memiliki akses ke transaksi ini' })
        }

        await prisma.transaction.delete({ where: { id } })

        res.json({ message: 'Transaksi dihapus' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const update = async (req, res) => {
    try {
        const id = Number(req.params.id)
        const { bookId, qty } = req.body

        const existing = await prisma.transaction.findUnique({ where: { id } })

        if (!existing) {
            return res.status(404).json({ message: 'Transaksi tidak ditemukan' })
        }

        if (req.user.role !== 'admin' && existing.userId !== req.user.id) {
            return res.status(403).json({ message: 'Anda tidak memiliki akses ke transaksi ini' })
        }

        const book = await prisma.book.findUnique({
            where: { id: bookId }
        })

        if (!book) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' })
        }

        const total = book.price * qty

        const transaksi = await prisma.transaction.update({
            where: { id },
            data: { bookId, qty, total }
        })

        res.json({ message: 'Transaksi berhasil diupdate', data: transaksi })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}