const express = require('express')
const router = express.Router()
const userController = require('../controllers/userController')
const blogController = require('../controllers/blogController')
const authMiddleware = require('../middlewares/authMiddleware')

router.post('/register', userController.registerController)
router.post('/login', userController.loginController)

router.post('/blogs', authMiddleware, blogController.createBlogController)
router.get('/blogs', blogController.getAllBlogsController)
router.put('/blogs/:id', authMiddleware, blogController.updateBlogController)
router.delete('/blogs/:id', authMiddleware, blogController.deleteBlogController)
router.post('/blogs/:id/comments', authMiddleware, blogController.addCommentController)

module.exports = router