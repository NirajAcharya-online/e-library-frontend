import Image from "next/image";
import React from "react";
import PaperBg from "../../../../public/paper-bg.jpg";
import Book from "../../../../public/book.png";

const Banner = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-0 pt-10 pb-5">
      <div className="relative h-[300px] w-full overflow-hidden rounded-2xl shadow-xl md:h-[350px]">
        <Image
          src={PaperBg}
          alt="background"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />

        <div className="relative z-10 flex h-full items-center justify-between px-8 md:px-16">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Connect, Share and Trade Your{" "}
              <span className="text-orange-400">Favourite Reads...</span>
            </h1>
            <p className="mt-4 text-lg text-gray-200 hidden md:block">
              Discover a community of book lovers and exchange your stories.
            </p>
          </div>

          <div className="hidden md:block self-center lg:self-end pr-10">
            <Image
              src={Book}
              alt="featured book"
              width={300}
              height={300}
              className="drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] transform rotate-12"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
