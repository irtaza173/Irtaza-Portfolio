export const metadata = { title: 'Page not found | Irtaza Nadeem' };

export default function NotFound() {
  return (
    <main className="missing">
      <h1>This page doesn&apos;t exist</h1>
      <p>The link may be old or mistyped. My projects, resume and contact details are all on the home page.</p>
      <a href="/" className="btn btn-solid">Go to the home page</a>
    </main>
  );
}
