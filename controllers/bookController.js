const Book = require("../models/Book.model");

exports.getBooks = async (req, res, next) => {
  try {
    const books = await Book.findAll();
    res.status(200).json({ total: books.length, data: books });
  } catch (error) {
    next(error);
  }
};

exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(Number(req.params.id));
    if (!book) {
      return res.status(404).json({ error: "Livre non trouvé" });
    }
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

exports.createBook = async (req, res, next) => {
  try {
    const { title, author, available } = req.body;

    if (!title || !author) {
      return res.status(400).json({ error: "title et author sont requis" });
    }

    const book = await Book.create({ title, author, available });
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const updated = await Book.update(Number(req.params.id), req.body);
    if (!updated) {
      return res.status(404).json({ error: "Livre non trouvé" });
    }
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const deleted = await Book.delete(Number(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Livre non trouvé" });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
