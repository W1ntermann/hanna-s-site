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

        <div className="mx-auto max-w-[880px] px-6 py-12 md:py-20 text-center">
          <h1 className="text-[clamp(1.75rem,6vw,2.5rem)] font-bold leading-tight text-[var(--text)]">
            Канал для таргетологів
          </h1>

          <p className="mx-auto mt-5 max-w-[620px] text-[16px] leading-[1.7] text-[var(--text-muted)]">
            Про лідген, що доносить до потенційного клієнта цінність{" "}
            <span className="text-[var(--text)] font-semibold">
              роботи саме з тобою
            </span>{" "}
            <span className="text-[var(--text)]">
              <span className="font-semibold uppercase">ще до</span>{" "}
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

          <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
            {benefits.map((benefit) => (
              <h3
                key={benefit.id}
                className="text-sm font-semibold leading-none text-[var(--text)]"
              >
                {benefit.title}
              </h3>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-[680px] text-left">
            <div className="space-y-5 text-[16px] leading-[1.75] text-[var(--text)]">
              <p>
                Робочий простір для таргетологів і невеликих агентств, які залучають клієнтів на себе.
              </p>
              <p>
                Для тих, хто вже працює з лід-формами та стандартним лідогеном, але впирається в одне й те саме:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-[var(--text-muted)] marker:text-[var(--accent)]">
                <li>заявки є, але продавати холодним лідам складно;</li>
                <li>клієнти залишають контакти, порівнюють ціни, просять кейси й не бачать цінності вашої роботи.</li>
              </ul>
              <p>
                Показую логіку смислових воронок між рекламним кліком і заявкою, щоб потенційний замовник знайомився з вашим підходом, аргументами й рівнем ще до першого контакту.
              </p>
              <p>
                Якщо ваш чек від $800 і ви хочете змінити не черговий рекламний інструмент, а саму модель входу клієнта — доступ відкритий.
              </p>
            </div>

            <div className="mt-7 text-center">
            <a
              href="https://t.me/+BX_IRfmNH0gyMDky"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0088cc] px-7 py-4 text-sm font-semibold text-white shadow-[0_5px_0_#006fa3] shadow-[0_12px_30px_-8px_rgba(0,136,204,0.35)] transition-all duration-250 hover:bg-[#006fa3] active:translate-y-[3px] active:shadow-[0_2px_0_#005a8a]"
            >
              <Send className="h-4 w-4" fill="currentColor" />
              Отримати доступ до Telegram
            </a>
            </div>

            <p className="mt-5 text-center text-sm leading-relaxed text-[var(--text-muted)]">
            Без безкоштовних курсів з налаштування реклами й порад для новачків
            </p>
          </div>
        </div>
    </SiteLayout>
  );
}
