"use client";

import { SPINNERS } from "loading-dev";
import { useState } from "react";

const ENTRIES = Object.entries(SPINNERS);

export default function Page() {
  const [index, setIndex] = useState(0);
  const [name, Spinner] = ENTRIES[index];

  const step = (delta: number) =>
    setIndex((current) => (current + delta + ENTRIES.length) % ENTRIES.length);

  return (
    <main className="gallery">
      <div className="preview">
        <Spinner key={name} size={96} />
      </div>
      <nav>
        <button onClick={() => step(-1)} type="button">
          Previous
        </button>
        <button onClick={() => step(1)} type="button">
          Next
        </button>
      </nav>
    </main>
  );
}
