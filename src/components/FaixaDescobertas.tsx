"use client";

import { useRef, useSyncExternalStore } from "react";
import { descobertas } from "@/content/descobertas";
import { LinkDescobertas } from "./LinkDescobertas";

/*
  Faixa colorida que pisca no topo da página inicial, chamando para as
  Descobertas. Textos e interruptor: src/content/descobertas.ts.

  Cuidados com quem tem sensibilidade a luz ou movimento:
  • pisca menos de uma vez por segundo (o limite seguro é três);
  • tem botão para fechar, e continua fechada até a aba ser fechada;
  • fica parada para quem pediu "reduzir movimento" no aparelho.
  A animação está em globals.css (classe .faixa-descobertas).
*/
const CHAVE = "despertar-faixa-descobertas";
const ID = "faixa-descobertas";

// Se o navegador bloquear o armazenamento, a escolha vale até recarregar.
let fechadaNestaVisita = false;
const ouvintes = new Set<() => void>();

function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

function estaFechada() {
  if (fechadaNestaVisita) return true;
  try {
    return sessionStorage.getItem(CHAVE) === "fechada";
  } catch {
    return false;
  }
}

export function FaixaDescobertas({
  aoFechar,
}: {
  // Recebe quantos pixels da faixa estavam à vista (o cabeçalho sobe isso).
  aoFechar?: (alturaVisivel: number) => void;
}) {
  const faixa = useRef<HTMLDivElement>(null);
  const fechada = useSyncExternalStore(assinar, estaFechada, () => false);

  if (fechada) return null;

  function fechar() {
    const visivel = Math.max(0, faixa.current?.getBoundingClientRect().bottom ?? 0);
    fechadaNestaVisita = true;
    try {
      sessionStorage.setItem(CHAVE, "fechada");
    } catch {
      /* segue valendo até recarregar a página */
    }
    ouvintes.forEach((avisar) => avisar());
    aoFechar?.(visivel);
  }

  return (
    <>
      <div
        id={ID}
        ref={faixa}
        suppressHydrationWarning
        className="faixa-descobertas relative flex items-stretch overflow-hidden text-white"
      >
        <LinkDescobertas
          origem="faixa"
          className="relative flex min-h-[60px] min-w-0 flex-1 items-center justify-center gap-3 py-2.5 pl-4 pr-1 font-semibold leading-snug focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:gap-5 sm:pl-12 sm:text-lg"
        >
          <span className="text-[clamp(0.85rem,4vw,1rem)] sm:hidden">{descobertas.textoCelular}</span>
          <span className="hidden sm:inline">{descobertas.textoComputador}</span>
          <span className="faixa-descobertas-botao relative shrink-0 rounded-full px-4 py-2 font-bold sm:px-5 text-[var(--color-twilight)]">
            <span className="relative">{descobertas.botao}</span>
          </span>
        </LinkDescobertas>
        <button
          type="button"
          onClick={fechar}
          aria-label="Fechar o aviso das Descobertas"
          className="relative flex w-12 shrink-0 cursor-pointer items-center justify-center focus-visible:outline-offset-[-4px] focus-visible:outline-white"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {/*
        Ao recarregar a página, esconde a faixa já fechada ANTES de o
        navegador desenhar a tela (senão ela apareceria e sumiria). O
        "type" só vale no HTML pronto; no navegador o React assume.
      */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("${CHAVE}")==="fechada")document.getElementById("${ID}").style.display="none"}catch(e){}`,
        }}
      />
    </>
  );
}
