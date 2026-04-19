import { Book } from "@/types";
import BookCard from "./BookCard";
import React from "react";

const BookList = async () => {
  const response = await fetch(`${process.env.BACKEND_URL}/books`, {
    cache: "no-cache",
  });
  if (!response.ok) {
    throw new Error("Error occoured while getting books!");
  }
  const books = await response.json();
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-0 mt-10 mb-20">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {books.book &&
          books.book.map((book: Book) => (
            <React.Fragment key={book._id}>
              <BookCard book={book} />
              <BookCard book={book} />
              <BookCard book={book} />
            </React.Fragment>
          ))}
      </div>
    </div>
  );
};
export default BookList;
