import express from 'express'
import * as controller from '../controllers/user.controller.js'
import { authenticate, isAdmin } from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/register', controller.register)
router.post('/login', controller.login)
router.get('/', authenticate, isAdmin, controller.getAll)
router.get('/id/:id', authenticate, controller.getById)
router.put('/edit/:id', authenticate, controller.update)
router.delete('/delete/:id', authenticate, isAdmin, controller.remove)

export default router