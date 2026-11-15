"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="not-found" role="alert">
      <span className="eyebrow">LET’S TRY THAT AGAIN</span>
      <h1>This page couldn’t open.</h1>
      <p>Please retry, or return to the library.</p>
      <button className="primary-button" onClick={reset}>
        Try again
      </button>
      <a className="secondary-button" href="/library/">
        Open the library
      </a>
    </div>
  );
}
