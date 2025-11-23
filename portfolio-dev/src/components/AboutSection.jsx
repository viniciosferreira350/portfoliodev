import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Sobre <span className="text-primary">Mim</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Desenvolvedor Back-End & Estudante de Ciência da Computação
            </h3>

            <p className="text-muted-foreground">
              Atualmente no 3º ano de Ciência da Computação na Universidade
              FUMEC, atuo há mais de um ano no desenvolvimento web, criando
              landing pages, sites institucionais, blogs e soluções para
              negócios locais. Também participei de projetos reais de
              back-end, colaborando na implementação de APIs, integrações,
              automações e funcionalidades estratégicas para equipes de vendas
              e operações.
            </p>

            <p className="text-muted-foreground">
              Meu foco atual é evoluir como desenvolvedor back-end,
              aprofundando-me em Java (Spring Boot) e PHP (Laravel), sempre
              aplicando fundamentos sólidos, lógica bem estruturada, boas
              práticas e arquitetura limpa. Busco transformar conhecimento
              técnico em soluções consistentes, seguras e alinhadas às
              necessidades reais do negócio.
            </p>

            <p className="text-muted-foreground">
              Além da programação, trago uma forte visão de negócios devido à 
              minha experiência com vendas, CRM, automações e bots de WhatsApp,
              o que me permite entender problemas reais e entregar soluções
              focadas em resultados.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Entrar em Contato
              </a>

              <a
                href="https://docs.google.com/document/d/1HptiDmntqTgdSUxs43xhFR9TCIv1VpEz/edit?usp=sharing&ouid=106583420671982511895&rtpof=true&sd=true"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Desenvolvimento Back-End
                  </h4>
                  <p className="text-muted-foreground">
                    Construção de APIs, integrações, automações e sistemas
                    utilizando Java (Spring Boot) e PHP (Laravel).
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Desenvolvimento Web & UX
                  </h4>
                  <p className="text-muted-foreground">
                    Criação de interfaces modernas, landing pages e sites
                    responsivos com foco em clareza e experiência do usuário.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Automação & Processos</h4>
                  <p className="text-muted-foreground">
                    Experiência com automações para CRM, bots de WhatsApp,
                    scripts de produtividade e soluções aplicadas ao dia a dia
                    do negócio.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
