"use client";

import { descobertas } from "@/content/descobertas";
import { track } from "@/lib/analytics";

/*
  Link para o site das Descobertas (abre em nova aba).

  ⚠️ rel="noopener" SEM "noreferrer", de propósito: o painel do Marco
  nas Descobertas conta quantas pessoas vieram do site da clínica, e
  "noreferrer" esconderia essa origem (viraria "direto").

  "origem" vira o nome do evento no Clarity: descobertas_faixa,
  descobertas_menu, descobertas_rodape.
*/
export function LinkDescobertas({
  origem,
  className = "",
  onClick,
  children,
}: {
  origem: "faixa" | "menu" | "rodape";
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <a
      href={descobertas.url}
      target="_blank"
      rel="noopener"
      onClick={() => {
        track(`descobertas_${origem}`);
        onClick?.();
      }}
      className={className}
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
