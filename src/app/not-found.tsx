import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-5 py-28 sm:px-8">
      <span className="plaque text-cuivre">404</span>
      <h1 className="mt-4 font-display text-3xl text-encre sm:text-4xl">
        Cette adresse n&apos;existe pas.
      </h1>
      <p className="mt-3 max-w-md text-sm text-encre-soft">
        Le bien que vous cherchez a peut-être été vendu, loué, ou l&apos;adresse
        est incorrecte.
      </p>
      <Link
        href="/"
        className="mt-8 bg-ardoise px-6 py-3 text-sm font-medium text-blanc hover:bg-cuivre"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
