const Book = require("./book.model");
const User = require("../users/user.model");

// =====================
// CREATE BOOK (ADMIN)
// =====================
const postABook = async (req, res) => {
  try {
    console.log('POST /api/books/create-book received');
    console.log('req.body:', req.body);
    console.log('req.file:', req.file);

    const coverImage = req.file
      ? `/uploads/${req.file.filename}`
      : '/uploads/default.png';

    const payload = { ...req.body };

    // Convert string "true"/"false" to boolean
    if (typeof payload.trending === 'string') {
      payload.trending = payload.trending === 'true';
    }

    // Convert price to number (FormData sends strings)
    if (payload.price !== undefined) {
      payload.price = Number(payload.price);
    }

    const newBook = new Book({
      ...payload,
      coverImage,
    });

    await newBook.save();
    res.status(201).send({ message: "Book created successfully", book: newBook });

  } catch (error) {
    console.error('Error in postABook:', error);
    if (error.name === 'ValidationError') {
      const details = Object.keys(error.errors).reduce((acc, key) => {
        acc[key] = error.errors[key].message;
        return acc;
      }, {});
      return res.status(400).send({ message: 'Validation failed', details });
    }
    res.status(500).send({ message: "Failed to create book", error: error.message });
  }
};

// =====================
// GET ALL BOOKS
// =====================
const getAllBooks = async (req, res) => {
  try {
    const { search } = req.query;

    const filter = search
      ? {
          $or: [
            { title: { $regex: search, $options: "i" } },
            { author: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.status(200).send({ books });
  } catch (error) {
    res.status(500).send({ message: "Failed to fetch books" });
  }
};

// =====================
// GET SINGLE BOOK
// =====================
const getSingleBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send({ message: "Book not found" });
    res.status(200).send({ book });
  } catch (error) {
    res.status(500).send({ message: "Failed to fetch book" });
  }
};

// =====================
// UPDATE BOOK (ADMIN)
// =====================
const updatedBook = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Convert string "true"/"false" to boolean
    if (typeof updateData.trending === 'string') {
      updateData.trending = updateData.trending === 'true';
    }

    // Convert price to number
    if (updateData.price !== undefined) {
      updateData.price = Number(updateData.price);
    }

    // Use uploaded file if present, otherwise keep existing coverImage
    if (req.file) {
      updateData.coverImage = `/uploads/${req.file.filename}`;
    } else {
      delete updateData.coverImage;
    }

    const book = await Book.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!book) return res.status(404).send({ message: "Book not found" });

    res.status(200).send({ message: "Book updated successfully", book });
  } catch (error) {
    console.error('Error in updatedBook:', error);
    if (error.name === 'ValidationError') {
      const details = Object.keys(error.errors).reduce((acc, key) => {
        acc[key] = error.errors[key].message;
        return acc;
      }, {});
      return res.status(400).send({ message: 'Validation failed', details });
    }
    res.status(500).send({ message: "Failed to update book", error: error.message });
  }
};

// =====================
// DELETE BOOK (ADMIN)
// =====================
const deleteABook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).send({ message: "Book not found" });
    res.status(200).send({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).send({ message: "Failed to delete book" });
  }
};

// =====================
// LIKE BOOK
// =====================
const likeBook = async (req, res) => {
  try {
    const { userId } = req.body;
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send({ message: "Book not found" });

    const alreadyLiked = book.likes.find((l) => l.userId === userId);
    if (alreadyLiked) {
      book.likes = book.likes.filter((l) => l.userId !== userId);
    } else {
      book.likes.push({ userId });
    }

    await book.save();

    try {
      const user = await User.findById(userId);
      if (user) {
        const likedSet = new Set((user.likedBooks || []).map(String));
        if (alreadyLiked) {
          user.likedBooks = (user.likedBooks || []).filter(
            (id) => String(id) !== String(req.params.id)
          );
          const cat = book.category || 'Unknown';
          const current = user.preferences?.categories?.get(cat) || 0;
          if (current > 0) user.preferences.categories.set(cat, current - 1);
        } else {
          if (!likedSet.has(String(req.params.id))) {
            user.likedBooks = [...(user.likedBooks || []), req.params.id];
          }
          const cat = book.category || 'Unknown';
          user.preferences = user.preferences || { categories: {} };
          if (!user.preferences.categories) user.preferences.categories = new Map();
          const current = user.preferences.categories.get(cat) || 0;
          user.preferences.categories.set(cat, current + 1);
        }
        await user.save();
      }
    } catch (err) {
      console.error('Failed to update user likedBooks/preferences', err);
    }

    res.status(200).send({ book });
  } catch (error) {
    res.status(500).send({ message: "Failed to like book" });
  }
};

// =====================
// RECOMMENDATIONS
// =====================
const getRecommendedBooks = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) return res.status(404).send({ message: "Book not found" });

    const recommendations = await Book.find({
      category: book.category,
      _id: { $ne: id },
    }).limit(5);

    res.status(200).send({ recommendations });
  } catch (error) {
    res.status(500).send({ message: "Failed to get recommendations" });
  }
};

module.exports = {
  postABook,
  getAllBooks,
  getSingleBook,
  updatedBook,
  deleteABook,
  likeBook,
  getRecommendedBooks,
};