import { verifyToken } from '../lib/jwt.js'

// Memastikan request punya token yang valid, lalu menyimpan data user
// (id & role) yang sedang login ke req.user supaya bisa dipakai controller
export const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Silahkan login terlebih dahulu' })
        }

        const token = authHeader.split(' ')[1]
        const decoded = verifyToken(token)

        req.user = { id: decoded.id, role: decoded.role }
        next()
    } catch (error) {
        return res.status(401).json({ message: 'Sesi login tidak valid, silahkan login ulang' })
    }
}

// Hanya boleh diakses oleh user dengan role admin
export const isAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Hanya admin yang boleh mengakses fitur ini' })
    }
    next()
}