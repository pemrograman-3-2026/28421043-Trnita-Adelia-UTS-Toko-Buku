import express from 'express'
import * as controller from '../controllers/transaksi.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()

router.use(authenticate)

router.get('/', controller.getAll)
router.get('/id/:id', controller.getById)
router.post('/', controller.create)
router.put('/edit/:id', controller.update)
router.delete('/delete/:id', controller.remove)

export default router