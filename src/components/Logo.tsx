import Link from "next/link";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Victor de Jesus Fazekas — início">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary font-bold text-primary-foreground">VF</span>
      <span className="hidden leading-tight sm:block">
        <span className="block font-bold">Victor Fazekas</span>
        <span className="block text-xs text-muted-foreground">Pós-venda · Dados · BI</span>
      </span>
    </Link>
  );
}

export default Logo;
