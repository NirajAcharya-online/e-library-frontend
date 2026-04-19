import Image from "next/image";
import React from "react";
import PaperBg from "../../../../public/paper-bg.jpg";
import Book from "../../../../public/book.png";

const Banner = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="relative h-[300px] w-full overflow-hidden rounded-2xl shadow-lg md:h-[300px]">
        <Image
          src={PaperBg}
          alt="background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex h-full items-center justify-between px-8 md:px-16">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Connect, Share and Trade Your{" "}
              <span className="text-primary-400">Favourite Reads...</span>
            </h1>
          </div>
          <div className="hidden md:block self-end">
            <Image
              src={Book}
              alt="book"
              width={350}
              height={350}
              className="drop-shadow-2xl"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
