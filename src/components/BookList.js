import React from "react";

function BookList({ books, onRemove }) {
  return (
    <div>
      <h2>Library Books</h2>
      <ul>
        {books.map((book, index) => (
          <li key={index}>
            {book.title} by {book.author}
            <button onClick={() => onRemove(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;