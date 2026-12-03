import architectureImage from "../../assets/homepage/architeture-image.png";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a
          href="/"
          aria-label="DayTrader — início"
          className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <img
            src="/favicon.png"
            alt=""
            width="40"
            height="40"
            className="size-10"
          />
          <span>
            <span className="block text-lg font-bold leading-tight tracking-[-0.03em]">
              DayTrader
            </span>
            <span className="block text-xs text-muted-foreground">
              Benchmark Java EE
            </span>
          </span>
        </a>
        <a
          href="/daytrader/docs/tradeFAQ.html"
          className="rounded-sm px-2 py-2 text-sm font-semibold text-secondary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Perguntas frequentes
        </a>
      </header>

      <main>
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:px-12 lg:py-[4.5rem]">
            <div>
              <p className="mb-5 flex items-center gap-3 text-sm font-medium text-primary-foreground/75">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-8 bg-accent"
                />
                Benchmark de desempenho
              </p>
              <h1 className="max-w-[14ch] text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[3.7rem]">
                Uma carga real para medir o Java EE.
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">
                O DayTrader reúne uma aplicação web completa e cargas de
                trabalho focadas para avaliar escalabilidade e desempenho em
                servidores de aplicações.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-primary-foreground/15 pt-5 text-sm text-primary-foreground/90">
                <span>Java EE 7</span>
                <span className="border-l border-primary-foreground/25 pl-5">
                  WebSockets
                </span>
                <span className="border-l border-primary-foreground/25 pl-5">
                  Cargas completas e primitivas
                </span>
              </div>
            </div>

            <figure className="overflow-hidden rounded-md border border-primary-foreground/15 bg-card p-2 shadow-[0_20px_60px_rgba(0,0,0,0.18)] sm:p-4">
              <div className="flex items-center justify-between gap-4 px-2 pb-3 sm:px-3">
                <span className="text-sm font-semibold text-card-foreground">
                  Arquitetura da aplicação
                </span>
                <span className="text-xs text-muted-foreground">
                  Camadas Java EE
                </span>
              </div>
              <img
                src={architectureImage}
                alt="Diagrama da arquitetura DayTrader: navegador, servidor Java EE, componentes EJB e banco de dados"
                className="block h-auto w-full"
              />
            </figure>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="mb-9 grid gap-3 border-b border-border pb-7 md:grid-cols-[0.82fr_1.18fr] md:gap-10">
            <h2 className="max-w-[18ch] text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl">
              Do cenário completo às primitivas
            </h2>
            <p className="max-w-[66ch] text-base leading-7 text-muted-foreground">
              Explore os dois níveis do benchmark: fluxos que representam uma
              aplicação real e testes isolados para componentes específicos do
              servidor.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <article className="border-t-2 border-accent pt-5">
              <h3 className="text-xl font-semibold tracking-[-0.025em]">
                Aplicação DayTrader
              </h3>
              <p className="mt-3 max-w-[62ch] text-[0.95rem] leading-7 text-muted-foreground">
                Um benchmark de ponta a ponta baseado em cenários reais. A
                aplicação combina JSP, Servlets, EJB, JPA, JDBC, JSF, JMS,
                MDBs e WebSockets, além de transações síncronas e assíncronas.
              </p>
            </article>

            <article className="border-t-2 border-border-strong pt-5">
              <h3 className="text-xl font-semibold tracking-[-0.025em]">
                Primitivas
              </h3>
              <p className="mt-3 max-w-[62ch] text-[0.95rem] leading-7 text-muted-foreground">
                Cargas de trabalho independentes ajudam a avaliar partes do
                servidor, como servlet, JSP, beans de entidade, sessão e
                mensagens, além do suporte a sessões HTTP.
              </p>
            </article>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Quer conhecer os detalhes e cenários de uso?
            </p>
            <a
              href="/daytrader/docs/tradeFAQ.html"
              className="w-fit rounded-sm font-semibold text-accent-strong underline decoration-accent-soft underline-offset-4 transition-colors hover:text-accent-pressed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Consulte as perguntas frequentes
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
