const blogs = require('../models/blogModel')

exports.createBlogController = async (req, res, next) => {
  try {
    const { title, content } = req.body
    if (!title || !content) {
      return res.status(400).json({ success: false, message: "Title and content are required", data: null })
    }
    const blog = await blogs.create({ title, content, author: req.userId })
    res.status(201).json({ success: true, message: "Blog created successfully", data: blog })
  } catch (error) {
    next(error)
  }
}

exports.getAllBlogsController = async (req, res, next) => {
  try {
    const allBlogs = await blogs.find().populate('author', 'username email')
    res.status(200).json({ success: true, message: "Blogs fetched successfully", data: allBlogs })
  } catch (error) {
    next(error)
  }
}

exports.updateBlogController = async (req, res, next) => {
  try {
    const blog = await blogs.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found", data: null })
    }
    if (blog.author.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: "Only the author can edit this blog", data: null })
    }
    const { title, content } = req.body
    if (title) blog.title = title
    if (content) blog.content = content
    await blog.save()
    res.status(200).json({ success: true, message: "Blog updated successfully", data: blog })
  } catch (error) {
    next(error)
  }
}

exports.deleteBlogController = async (req, res, next) => {
  try {
    const blog = await blogs.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found", data: null })
    }
    if (blog.author.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: "Only the author can delete this blog", data: null })
    }
    await blog.deleteOne()
    res.status(200).json({ success: true, message: "Blog deleted successfully", data: null })
  } catch (error) {
    next(error)
  }
}

exports.addCommentController = async (req, res, next) => {
  try {
    const { text } = req.body
    if (!text) {
      return res.status(400).json({ success: false, message: "Comment text is required", data: null })
    }
    const blog = await blogs.findById(req.params.id)
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog not found", data: null })
    }
    blog.comments.push({ text, user: req.userId })
    await blog.save()
    res.status(201).json({ success: true, message: "Comment added successfully", data: blog })
  } catch (error) {
    next(error)
  }
}