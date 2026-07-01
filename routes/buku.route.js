import express from 'express'
import * as controller from '../controllers/buku.controller.js'
import { authenticate, isAdmin } from '../middleware/auth.middleware.js'
import { uploadBookImage } from '../middleware/upload.middleware.js'

const router = express.Router()

router.get('/', controller.getAll)
router.get('/id/:id', controller.getById)
router.post('/', controller.create)
router.put('/edit/:id', controller.update)
router.delete('/delete/:id', controller.remove)
router.post('/upload-image/:id', authenticate, isAdmin, uploadBookImage.single('image'), controller.uploadImage)

export default router