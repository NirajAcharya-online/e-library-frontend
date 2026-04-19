import Banner from "@/app/(home)/components/Banner";
import BookList from "./components/BookList";
import { Suspense } from "react";

export default async function Home() {
  // Fetching data from backend

  return (
    <>
      <Banner />
      <Suspense fallback={"Loading...."}>
        <BookList />
      </Suspense>
    </>
  );
}
