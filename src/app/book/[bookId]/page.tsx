import React from "react";
import Image from "next/image";
import { Book } from "@/types";
import DownloadButton from "./components/DownloadButton";

const SingleBookPage = async ({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) => {
  const { bookId } = await params;
  let book: Book | null = null;

  try {
    const response = await fetch(`${process.env.BACKEND_URL}/books/${bookId}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) throw new Error("Error fetching book");
    const data = await response.json();
    book = data.book;
  } catch (err) {
    console.error(err);
    throw new Error("Error fetching book details");
  }

  if (!book) throw new Error("Book not found");

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-3 gap-10 px-5 py-5 md:min-h-[calc(100vh-150px)] items-center">
      <div className="md:col-span-2 pr-0 md:pr-10 text-primary-950">
        <h1 className="mb-3 text-3xl md:text-5xl font-bold leading-tight">
          {book.title}
        </h1>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-medium text-gray-500">by</span>
          <span className="text-lg font-bold text-primary-700">
            {book.author?.name || "Unknown Author"}
          </span>
        </div>

        <p className="text-sm md:text-base leading-relaxed text-gray-700 bg-gray-50 p-5 rounded-lg  line-clamp-[10]">
          {book.description}
        </p>

        <div className="mt-6">
          <DownloadButton fileLink={book.file} />
        </div>
      </div>

      <div className="flex justify-center md:justify-end">
        <Image
          src={book.coverImage}
          alt={book.title}
          className="rounded-lg border shadow-xl object-contain max-h-[70vh] w-auto"
          height={400}
          width={280}
          priority
        />
      </div>
    </div>
  );
};

export default SingleBookPage;
