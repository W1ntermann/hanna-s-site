import type { Metadata } from "next";
import Image from "next/image";
import { Send } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

export const metadata: Metadata = {
  title: "LUKINA | PRO LEADGEN — Канал для таргетологів",
  description:
    "Канал для таргетологів про лідген, що доносить цінність роботи саме з вами ще до першого контакту. Приєднуйтеся до каналу LUKINA | PRO LEADGEN.",
  openGraph: {
    title: "LUKINA | PRO LEADGEN — Канал для таргетологів — Hanna Lukina",
    description:
      "Про лідген, що доносить до потенційного клієнта цінність роботи саме з тобою ще до першого контакту.",
    type: "website",
  },
};

const telegramUrl = "https://t.me/+BX_IRfmNH0gyMDky";

const benefits = [
  {
    id: "materials",
    title: (
      <>
        + корисні <span className="font-semibold text-[var(--text)]">матеріали</span>
      </>
    ),
  },
  {
    id: "logic",
    title: (
      <>
        + розбір <span className="font-semibold text-[var(--text)]">логіки</span>
      </>
    ),
  },
  {
    id: "chat",
    title: (
      <>
        + чат <span className="font-semibold text-[var(--text)]">спілкування</span>
      </>
    ),
  },
];

export default function InvitationPage() {
  return (
    <SiteLayout>
        <Image
          src="/images/leadGenNew.jpg"
          alt="LUKINA | PRO LEADGEN"
          width={1584}
          height={396}
          priority
          className="w-full h-auto object-cover mb-10 md:mb-12"
        />

        <div className="mx-auto max-w-[880px] px-6 py-12 md:py-20 text-center space-y-10">
          <h1 className="text-[clamp(1.75rem,6vw,2.5rem)] font-bold leading-tight text-[var(--text)]">
          Канал для таргетологів
        </h1>

        <p className="mx-auto mt-4 max-w-[600px] text-[16px] leading-[1.6] text-[var(--text-muted)]">
          Про лідген, що доносить до потенційного клієнта цінність{" "}
          <span className="text-[var(--text)] font-semibold">
            роботи саме з
          </span>{" "}
          <span className="text-[var(--text)] font-semibold">
            тобою
          </span>{" "}
          <span className="text-[var(--text)]">
            <span className="font-semibold uppercase">ЩЕ ДО</span>{" "}
            <span className="font-[var(--font-accent)]">першого контакту</span>
          </span>
        </p>

        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#0088cc] px-8 py-4 text-sm font-semibold text-white shadow-[0_5px_0_#006fa3] shadow-[0_12px_30px_-8px_rgba(0,136,204,0.35)] transition-all duration-250 hover:bg-[#006fa3] active:translate-y-[3px] active:shadow-[0_2px_0_#005a8a]"
        >
          <Send className="h-4 w-4" fill="currentColor" />
          <span>Перейти в канал</span>
        </a>

        <div className="mx-auto max-w-[880px] px-6 py-12 md:py-20 space-y-10">
          <p className="mx-auto mt-4 max-w-[600px] text-center text-[16px] leading-[1.6] text-[var(--text)] whitespace-pre-line">
            Робочий простір для таргетологів і невеликих агентств, які залучають клієнтів на себе

            Для тих, хто вже працює з лід-формами та стандартним лідогеном, але впирається в одне й те саме:

            • заявки є, але продавати холоднім лідам складно;
            • клієнти залишають контакти, порівнюють ціни, просять кейси й не бачать цінності вашої роботи.

            Показую логіку смислових воронок між рекламним кліком і заявкою, щоб потенційний замовник знайомився з вашим підходом, аргументами й рівнем ще до першого контакту.

            Якщо ваш чек від $800 і ви хочете змінити не черговий рекламний інструмент, а саму модель входу клієнта — доступ відкритий.

            <a
              href="https://t.me/+BX_IRfmNH0gyMDky"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0088cc] px-6 py-3 text-sm font-medium text-white shadow-[0_5px_0_#006fa3] shadow-[0_12px_30px_-8px_rgba(0,136,204,0.35)] transition-all duration-250 hover:bg-[#006fa3] active:translate-y-[3px] active:shadow-[0_2px_0_#005a8a]"
            >
              <Send className="h-4 w-4" fill="currentColor" />
              Отримати доступ до Telegram
            </a>
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            Без безкоштовних курсів з налаштування реклами й порад для новачків
          </p>
        </div>

        <div className="mt-12 flex flex-row gap-6 justify-center">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="text-center flex-1 max-w-[240px]">
              <h3 className="text-sm font-semibold leading-none text-[var(--text)] mb-2">
                {benefit.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
