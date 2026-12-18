import { descobertas } from "@/content/descobertas";
import { LinkDescobertas } from "./LinkDescobertas";

/*
  Faixa colorida que pisca no topo da página inicial, chamando para as
  Descobertas. Textos e interruptor: src/content/descobertas.ts.
  Não tem botão de fechar, a pedido do Marco (18/12/2026).

  Cuidados com quem tem sensibilidade a luz ou movimento:
  • pisca menos de uma vez por segundo (o limite seguro é três);
  • fica parada para quem pediu "reduzir movimento" no aparelho.
  A animação está em globals.css (classe .faixa-descobertas).
*/
export function FaixaDescobertas() {
  return (
    <div className="faixa-descobertas relative overflow-hidden text-white">
      <LinkDescobertas
        origem="faixa"
        className="relative flex min-h-[60px] items-center justify-center gap-3 px-4 py-2.5 font-semibold leading-snug focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:gap-5 sm:text-lg"
      >
        <span className="text-[clamp(0.85rem,4vw,1rem)] sm:hidden">{descobertas.textoCelular}</span>
        <span className="hidden sm:inline">{descobertas.textoComputador}</span>
        <span className="faixa-descobertas-botao relative shrink-0 rounded-full px-4 py-2 font-bold sm:px-5 text-[var(--color-twilight)]">
          <span className="relative">{descobertas.botao}</span>
        </span>
      </LinkDescobertas>
    </div>
  );
}
