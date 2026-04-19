import { Book } from "@/types";
import BookCard from "./BookCard";
import React from "react";

const BookList = ({ books }: { books: Book[] }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-0 mt-10 mb-20">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {books &&
          books.map((book) => (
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
