import React, { useState } from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import SearchBar from "./components/SearchBar";

function App() {
  const [books, setBooks] = useState([
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "1984", author: "George Orwell" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" }
  ]);
  const [query, setQuery] = useState("");

  const handleAddBook = (book) => {
    setBooks([...books, book]);
  };

  const handleRemoveBook = (index) => {
    const newBooks = books.filter((_, i) => i !== index);
    setBooks(newBooks);
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Library Management System</h1>
      <SearchBar query={query} setQuery={setQuery} />
      <BookForm onAdd={handleAddBook} />
      <BookList books={filteredBooks} onRemove={handleRemoveBook} />
    </div>
  );
}

export default App;