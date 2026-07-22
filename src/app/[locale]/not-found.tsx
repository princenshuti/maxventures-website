import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-6 py-32">
      <p className="font-(family-name:--font-display) text-sm font-semibold tracking-wider text-brand-300 uppercase">404</p>
      <h1 className="font-(family-name:--font-display) text-3xl font-semibold text-bright">
        Page not found · Page introuvable
      </h1>
      <p className="text-dim">
        The page you are looking for does not exist or has moved. · La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/en"
        className="mt-2 inline-flex rounded-lg btn-grad px-5 py-2.5 font-(family-name:--font-display) text-sm font-semibold text-white transition-colors hover:brightness-110"
      >
        Back to home · Retour à l&apos;accueil
      </Link>
    </div>
  );
}
