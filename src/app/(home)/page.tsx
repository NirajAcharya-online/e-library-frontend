import Banner from "@/app/(home)/components/Banner";
import BookList from "./components/BookList";

export default async function Home() {
  // Fetching data from backend
  const response = await fetch(`${process.env.BACKEND_URL}/books`);
  if (!response.ok) {
    throw new Error("Error occoured while getting books!");
  }
  const books = await response.json();

  return (
    <>
      <Banner />
      <BookList books={books.book} />
    </>
  );
}
