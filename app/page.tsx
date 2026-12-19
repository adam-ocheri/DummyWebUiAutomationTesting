"use client";

// comment mod to trigger push to repo

import { useState, type ChangeEvent } from "react";

export default function Home() {
  const [text, setText] = useState("");

  function handleTextChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    console.log("[webui] text changed:", value);
    setText(value);
  }

  function handleButtonClick() {
    console.log("[webui] button clicked with text:", text);
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col gap-4 p-8">
        <label htmlFor="text-input" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Enter some text
        </label>
        <input
          id="text-input"
          data-testid="text-input"
          type="text"
          value={text}
          onChange={handleTextChange}
          placeholder="Type here..."
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        <button
          type="button"
          data-testid="submit-button"
          onClick={handleButtonClick}
          className="rounded-md bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Submit
        </button>
      </main>
    </div>
  );
}
