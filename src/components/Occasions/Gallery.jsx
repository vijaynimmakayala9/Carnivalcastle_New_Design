"use client";
import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import Image from "next/image";
import { FestivalAccent } from "@/components/Global/FestivalExperience";
import { X } from "lucide-react";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";

export default function Gallery({ images }) {
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  useEffect(() => {
    if (index !== null && !dialog.current.open) dialog.current.showModal();
  }, [index]);
  function close() {
    setIndex(null);
    dialog.current?.close();
    opener.current?.focus();
  }
  function step(n) {
    setIndex((i) => (i + n + images.length) % images.length);
  }
  return (
    <>
      <div className="royal-photo-grid grid grid-cols-2 gap-3 md:grid-cols-3">
        {images.map((image, i) => (
          <button
            key={image}
            onClick={(e) => {
              opener.current = e.currentTarget;
              setIndex(i);
            }}
            className="royal-photo group relative aspect-[4/3] overflow-hidden rounded-2xl border border-default-border focus-visible:outline-2 focus-visible:outline-royal-purple"
            aria-label={"Open celebration photo " + (i + 1)}
          >
            <Image
              src={image}
              fill
              alt={"Celebration gallery photo " + (i + 1)}
              sizes="(max-width:768px) 45vw, 30vw"
              className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
            />
            <FestivalAccent className="pointer-events-none absolute left-2 top-2 rounded-full bg-brand-white/90 p-1 ring-1 ring-gold-border" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="fixed inset-0 m-auto w-[94vw] max-w-4xl rounded-2xl bg-deep-purple p-4 text-white-text backdrop:bg-deep-purple/80"
      >
        <div className="mb-3 flex items-center justify-between">
          <p>
            Celebration photo {index === null ? "" : index + 1} /{" "}
            {images.length}
          </p>
          <button aria-label="Close gallery" onClick={close} className="p-2">
            <X />
          </button>
        </div>
        {index !== null && (
          <div className="relative h-[65vh]">
            <Image
              src={images[index]}
              fill
              sizes="90vw"
              className="object-contain"
              alt={"Celebration photo " + (index + 1)}
            />
          </div>
        )}
        <div className="mt-3 flex justify-between">
          <button
            aria-label="Previous photo"
            onClick={() => step(-1)}
            className="p-3"
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Next photo"
            onClick={() => step(1)}
            className="p-3"
          >
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </>
  );
}
