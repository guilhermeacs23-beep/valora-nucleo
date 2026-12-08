'use client'
import React, { useEffect, useState } from 'react'
import { VitrineValora } from './VitrineValora'

/* ═══════════════════════════════════════════════════════════════════════
   TELA DE LOGIN VALORA — a mesma porta para todo produto da casa.

   A logo da Valora manda; o nome do produto vem pequeno embaixo. Foi a
   inversão que resolveu o impasse: se a tela mostrasse só a Valora, a
   atendente do restaurante abriria o tablet às sete da noite e poderia achar
   que digitou o endereço errado — ela comprou "o sistema do restaurante" e
   talvez nunca ouça falar da Valora. Com a casa em cima e o produto embaixo,
   a marca lidera e a porta continua identificada.

   ESTE COMPONENTE NÃO SABE AUTENTICAR. Ele recebe `onEntrar` e devolve
   e-mail e senha; quem fala com o Supabase é cada aplicativo, porque cada um
   tem o seu cliente e o seu destino depois do login. É a regra do núcleo:
   componente não busca dado, recebe por props e devolve evento.

   Uma peça, uma propriedade de diferença entre sistemas:
     <LoginValora produto="Lead+" onEntrar={...} />
     <LoginValora produto="Rustic Burger" onEntrar={...} />
     <LoginValora onEntrar={...} />   ← sem produto: só a Valora
   ═══════════════════════════════════════════════════════════════════════ */

/* Fundo que troca sozinho a cada 7 dias: paisagens e bichos, nada que canse
   quem entra todo dia.

   Duas saíram em 08/09, depois de conferir as doze uma a uma no navegador:
   uma foto de rack de servidores, que não é paisagem nem bicho e era
   justamente a da semana, e uma URL quebrada que abria a tela sem fundo
   nenhum — invisível no dia a dia porque só aparecia de doze em doze semanas.

   Em 22/09/2026 saiu o gato de parede verde, a pedido dele. Tirar um item
   desloca o resto -- o indice e o resto da divisao pelo tamanho da lista --
   entao a semana corrente passa a mostrar outra foto na hora, que era o
   efeito desejado.

   Quem mexer aqui: abra a imagem antes de commitar. Foto do Unsplash some. */
const FUNDOS = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85',
  'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1920&q=85',
  'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=85',
  'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1920&q=85',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=85',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=85',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=85',
  'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1920&q=85',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=85',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1920&q=85',
  'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=1920&q=85',
]

export function fundoDaSemana(lista: string[] = FUNDOS): string {
  const semana = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000))
  return lista[semana % lista.length]
}

/* TEMPORADA DE FIM DE ANO (pedido de 08/12/2026)

   Por cima da foto da semana, em todos os sistemas de uma vez:
     08/12 a 25/12 -> uma foto de Natal por dia (18 fotos, 18 dias)
     26/12 a 31/12 -> uma foto de Ano Novo por dia (6 fotos)
     01/01         -> nascer do sol com o ano novo escrito em cima ("2027")
     02/01 em diante -> volta sozinho para a foto da semana.
   Conta pela data de Brasilia, nao do servidor nem da Vercel: a virada tem
   que acontecer a meia-noite daqui. Vale para os proximos anos tambem -- o
   ano escrito no dia 1o vem do calendario, nao de um numero fixo.

   As 25 foram abertas uma a uma em 08/12/2026 antes de entrar aqui. */
const UNS = (id: string) => `https://images.unsplash.com/photo-${id}?w=1920&q=85`
const NATAL = [
  '1477601263568-180e2c6d046e', // 08 rua com neve e luzes
  '1517299321609-52687d1bc55a', // 09 cabana na neve
  '1512389142860-9c449e58a543', // 10 guirlanda sobre a neve
  '1513297887119-d46091b24bfa', // 11 pinheiro com pisca-pisca
  '1511268011861-691ed210aae8', // 12 vermelho com azevinho
  '1513885535751-8b9238bd345a', // 13 presentes
  '1576919228236-a097c32a5cd4', // 14 enfeites sobre rosa
  '1543589077-47d81606c1bf',    // 15 botinha na arvore
  '1543934638-bd2e138430c4',    // 16 arvore com bolas vermelhas
  '1575384043001-f37f48835528', // 17 presente nas maos
  '1607344645866-009c320b63e0', // 18 lacos dourados
  '1608096299210-db7e38487075', // 19 cachorrinho de Papai Noel
  '1606830733744-0ad778449672', // 20 arvore branca
  '1512474932049-78ac69ede12c', // 21 bola de Natal com luzes
  '1482517967863-00e15c9b44be', // 22 arvore e meias
  '1607262807149-dfd4c39320a6', // 23 casa enfeitada
  '1543258103-a62bdc069871',    // 24 arvore com luzes ao fundo
  '1545622783-b3e021430fee',    // 25 familia montando a arvore
].map(UNS)
const ANO_NOVO = [
  '1482329833197-916d32bdae74', // 26 cartao "New Year" entre pinheiros
  '1467810563316-b5476525c0f9', // 27 estrelinhas acesas
  '1513151233558-d860c5398176', // 28 confete
  '1531686264889-56fdcabd163f', // 29 fogos em brilho
  '1546271876-af6caec5fae5',    // 30 fogos sobre a cidade
  '1498931299472-f7a63a5a1cfa', // 31 fogos sobre a agua
].map(UNS)
const ANO_NOVO_DIA_1 = UNS('1501436513145-30f24e19fcc8') // nascer do sol no mar

export type FundoTemporada = { url: string; ano?: number }

export function fundoDaTemporada(agora: Date = new Date()): FundoTemporada | null {
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(agora)
  const ano = Number(p.find(x => x.type === 'year')?.value)
  const mes = Number(p.find(x => x.type === 'month')?.value)
  const dia = Number(p.find(x => x.type === 'day')?.value)
  if (mes === 12 && dia >= 8 && dia <= 25) return { url: NATAL[dia - 8] }
  if (mes === 12 && dia >= 26) return { url: ANO_NOVO[dia - 26] }
  if (mes === 1 && dia === 1) return { url: ANO_NOVO_DIA_1, ano }
  return null
}

/* A conta acima está certa — o que estava errado era ONDE ela rodava.

   A tela de login é pré-renderizada no build. `Date.now()` rodava no
   servidor, no dia da publicação, e a URL saía gravada no atributo `style`
   do HTML. Depois disso a foto só mudava quando o app era publicado de novo:
   trocava por deploy, não por semana.

   Medido em 22/09/2026, quando a semana certa era a #7:
     hub-valora            → #5   (publicado na semana 5)
     rustic-burgger        → #5   (idem)
     sttetic-three-center  → #7   ✓ só porque tinha sido publicado naquele dia
   Três apps, mesmo código, fotos diferentes — pela data do build.

   A hidratação não conserta sozinha: o React reaproveita o HTML do servidor e
   não repinta um `style` inline que nenhuma mudança de estado tocou.

   Então o fundo virou estado, escolhido DEPOIS de montar, quando existe o
   relógio de quem está olhando. Enquanto não monta fica só o azul escuro da
   marca — meio segundo de cor sólida é melhor que a foto errada por semanas.
*/
function useFundoDaSemana(lista?: string[]): FundoTemporada | null {
  const [fundo, setFundo] = useState<FundoTemporada | null>(null)
  useEffect(() => { setFundo(fundoDaTemporada() ?? { url: fundoDaSemana(lista) }) }, [lista])
  return fundo
}

/* Azuis tirados do próprio logo: o ciano das linhas e o azul escuro do "V".
   O botão é da Valora, não do produto — senão cada sistema quer a sua cor e
   a peça deixa de ser única. */
const AZUL = '#1273C4'
const AZUL_ESCURO = '#0E3A6B'
const CIANO = '#22B8F0'

export type LoginValoraProps = {
  /** Nome do produto, pequeno sob a logo. Sem ele, aparece só a Valora. */
  produto?: string
  /** Frase curta abaixo do nome do produto. */
  tagline?: string
  /** Cada app tem a sua logo em public/valora.png — mesmo caminho, mesmo arquivo. */
  logoSrc?: string
  /** Recebe as credenciais e devolve erro em texto, ou nada se deu certo. */
  onEntrar: (email: string, senha: string) => Promise<string | void>
  /** Link de "criar conta". Sem ele, a linha não aparece. */
  hrefCriarConta?: string
  /** Mostra os quadrinhos do que a Valora faz. */
  vitrine?: boolean
  fundos?: string[]
}

/**
 * Só a moldura: fundo que troca sozinho, logo da Valora, nome do produto e a
 * vitrine. O que vai no lugar do cartão é problema de cada sistema.
 *
 * Existe porque o Studio J.C. tem regras que a tela padrão não tem — login
 * por e-mail ou por celular, troca de senha ali mesmo, três destinos
 * diferentes depois de entrar. Trocar a tela inteira levaria essas regras
 * junto. Com a moldura separada, o sistema ganha o visual novo e o formulário
 * dele continua exatamente como está.
 */
export function MolduraValora({
  produto,
  tagline,
  logoSrc = '/valora.png',
  vitrine = true,
  fundos,
  children,
}: {
  produto?: string
  tagline?: string
  logoSrc?: string
  vitrine?: boolean
  fundos?: string[]
  children: React.ReactNode
}) {
  const fundo = useFundoDaSemana(fundos)

  return (
    <div
      style={{
        // width 100% nao e enfeite. A moldura e um item flex dentro do layout
        // de quem a usa, e no Studio J.C esse layout e um
        // `flex items-center justify-center`. Sem largura declarada, o item
        // encolhe ate o tamanho do conteudo: 291px numa janela de 774px. O
        // fundo da semana virou uma faixa no meio da tela e o papel de parede
        // do proprio app (o `bg-fractal.jpg` dourado do Studio) apareceu dos
        // dois lados. No Lead+ nao deu porque la o pai nao centraliza — ou
        // seja, o erro so aparecia no segundo sistema a usar a peca.
        width: '100%',
        position: 'relative', display: 'flex', alignItems: 'center',
        minHeight: '100vh', overflow: 'hidden',
        backgroundColor: AZUL_ESCURO,
        backgroundImage: fundo ? `url(${fundo.url})` : undefined,
        transition: 'background-image 300ms ease-in',
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}
    >
      <style>{`
        @media (max-width: 900px) {
          .valora-marca { display: none !important; }
          .valora-card-area { padding: 0 6% !important; flex: 1 !important;
                              display: flex !important; justify-content: center !important; }
          /*
            A regra do cartao. Ela existia na v0.4 e eu a perdi na v0.5.0, ao
            reescrever esta media query quando o cartao saiu daqui e virou
            children. Sem ela o cartao fica com os 400px fixos do estilo
            inline; numa tela de 375px ele estoura, e como a moldura tem
            overflow:hidden nao aparece nem barra de rolagem — o lado direito
            simplesmente some, com o botao "Criar conta" cortado no meio.

            Vale para qualquer filho que use a classe .valora-card, nao so
            para o formulario padrao. Quem traz cartao proprio (o Studio J.C)
            nao usa a classe e nao e afetado.
          */
          .valora-card { width: 100% !important; max-width: 400px !important;
                         box-sizing: border-box !important;
                         padding: 32px 24px !important; }
        }
      `}</style>

      <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,10,25,0.42)' }} />

      {fundo?.ano && (
        <div aria-hidden="true" style={{
          position: 'absolute', left: '12%', bottom: '7%', zIndex: 5, pointerEvents: 'none',
          color: '#fff', textShadow: '0 6px 40px rgba(0,0,0,0.45)', lineHeight: 0.9,
        }}>
          <div style={{ fontSize: 'clamp(16px, 2vw, 24px)', letterSpacing: '0.35em', textTransform: 'uppercase', opacity: 0.9, marginBottom: 8 }}>
            Feliz Ano Novo
          </div>
          <div style={{ fontSize: 'clamp(84px, 15vw, 220px)', fontWeight: 800, letterSpacing: '-0.04em' }}>
            {fundo.ano}
          </div>
        </div>
      )}

      {vitrine && <VitrineValora />}

      <div
        className="valora-marca"
        style={{
          position: 'relative', zIndex: 10, flex: 1,
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '0 0 0 12%',
        }}
      >
        <img
          src={logoSrc}
          alt="Valora Business Technology"
          style={{ width: 'min(360px, 60%)', height: 'auto', filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.45))' }}
        />
        {produto && (
          <p style={{
            margin: '18px 0 0', fontSize: 22, fontWeight: 600,
            color: 'rgba(255,255,255,0.92)',
            textShadow: '0 2px 12px rgba(0,0,0,0.5)', letterSpacing: '-0.01em',
          }}>{produto}</p>
        )}
        {tagline && (
          <p style={{
            margin: '4px 0 0', fontSize: 15,
            color: 'rgba(255,255,255,0.70)', textShadow: '0 1px 8px rgba(0,0,0,0.4)',
          }}>{tagline}</p>
        )}
      </div>

      <div className="valora-card-area" style={{ position: 'relative', zIndex: 10, padding: '0 72px 0 0', flexShrink: 0 }}>
        {children}
      </div>
    </div>
  )
}

export function LoginValora({
  produto,
  tagline,
  logoSrc = '/valora.png',
  onEntrar,
  hrefCriarConta,
  vitrine = true,
  fundos,
}: LoginValoraProps) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [verSenha, setVerSenha] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      const problema = await onEntrar(email, senha)
      if (problema) {
        setErro(problema)
        setCarregando(false)
      }
      // Sem problema: quem chamou cuida do redirecionamento. Não desligamos o
      // "Entrando…" de propósito — a tela vai trocar, e piscar o botão de
      // volta para "Entrar" no meio do caminho parece que falhou.
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não consegui entrar. Tente de novo.')
      setCarregando(false)
    }
  }

  const rotulo = { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }
  const campo: React.CSSProperties = {
    width: '100%', padding: '11px 40px 11px 38px', fontSize: 14,
    border: '1px solid #e5e7eb', borderRadius: 10, outline: 'none',
    color: '#111', background: '#fff', boxSizing: 'border-box',
  }

  return (
    <MolduraValora produto={produto} tagline={tagline} logoSrc={logoSrc} vitrine={vitrine} fundos={fundos}>
        <div
          className="valora-card"
          style={{
            width: 400, boxSizing: 'border-box',
            background: '#fff', borderRadius: 24, padding: '40px 36px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.40), 0 8px 24px rgba(0,0,0,0.18)',
          }}
        >
          <div style={{ marginBottom: 26, textAlign: 'center' }}>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#111' }}>Fazer login</h1>
            <p style={{ margin: '6px 0 0', fontSize: 13, color: '#9ca3af' }}>Entre na sua conta</p>
          </div>

          {erro && (
            <div
              role="alert"
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: 10, padding: '10px 14px', marginBottom: 18,
                color: '#dc2626', fontSize: 13,
              }}
            >
              {erro}
            </div>
          )}

          <form onSubmit={enviar}>
            <div style={{ marginBottom: 16 }}>
              <label htmlFor="valora-email" style={rotulo}>E-mail</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 13, top: 12, color: '#9ca3af', fontSize: 15 }}>✉</span>
                <input
                  id="valora-email" type="email" required autoComplete="email"
                  placeholder="seu@email.com.br" value={email}
                  onChange={(e) => setEmail(e.target.value)} style={campo}
                />
              </div>
            </div>

            <div style={{ marginBottom: 22 }}>
              <label htmlFor="valora-senha" style={rotulo}>Senha</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 13, top: 12, color: '#9ca3af', fontSize: 15 }}>🔒</span>
                <input
                  id="valora-senha" type={verSenha ? 'text' : 'password'} required
                  autoComplete="current-password" placeholder="••••••••" value={senha}
                  onChange={(e) => setSenha(e.target.value)} style={campo}
                />
                <button
                  type="button" onClick={() => setVerSenha((v) => !v)}
                  aria-label={verSenha ? 'Esconder a senha' : 'Mostrar a senha'}
                  style={{
                    position: 'absolute', right: 10, top: 8, background: 'none',
                    border: 'none', cursor: 'pointer', color: '#9ca3af', fontSize: 15, padding: 4,
                  }}
                >
                  {verSenha ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            <button
              type="submit" disabled={carregando}
              style={{
                width: '100%', padding: '13px 0', fontSize: 15, fontWeight: 700, color: '#fff',
                background: carregando ? AZUL_ESCURO : `linear-gradient(135deg, ${CIANO}, ${AZUL})`,
                border: 'none', borderRadius: 12,
                cursor: carregando ? 'default' : 'pointer',
                boxShadow: `0 8px 22px ${AZUL}44`,
                transition: 'filter .15s',
              }}
              onMouseOver={(e) => { if (!carregando) e.currentTarget.style.filter = 'brightness(1.08)' }}
              onMouseOut={(e) => { e.currentTarget.style.filter = 'none' }}
            >
              {carregando ? 'Entrando…' : 'Entrar'}
            </button>
          </form>

          {hrefCriarConta && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '22px 0 16px' }}>
                <div style={{ flex: 1, height: 1, background: '#f0f0f0' }} />
                <span style={{ fontSize: 12, color: '#c4c4c4' }}>ou</span>
                <div style={{ flex: 1, height: 1, background: '#f0f0f0' }} />
              </div>
              <p style={{ margin: 0, textAlign: 'center', fontSize: 13, color: '#9ca3af' }}>
                Novo na equipe?{' '}
                <a href={hrefCriarConta} style={{ color: AZUL, fontWeight: 700, textDecoration: 'none' }}>
                  Criar conta
                </a>
              </p>
            </>
          )}
        </div>
    </MolduraValora>
  )
}

export default LoginValora
