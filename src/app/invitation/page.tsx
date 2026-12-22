import type { Metadata } from "next";
import Image from "next/image";
import { Send } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

export const metadata: Metadata = {
  title: "LUKINA | PRO LEADGEN",
  description:
    "Робочий простір для таргетологів і невеликих агенцій, які залучають клієнтів на себе.",
  openGraph: {
    title: "LUKINA | PRO LEADGEN — Hanna Lukina",
    description:
      "Робочий простір для таргетологів і невеликих агенцій, які залучають клієнтів на себе.",
    type: "website",
  },
};

const telegramUrl = "https://t.me/+BX_IRfmNH0gyMDky";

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

        <div className="mx-auto max-w-[880px] px-6 py-12 md:py-20">
          <div className="mx-auto max-w-[680px]">
            <div className="space-y-5 text-[16px] leading-[1.75] text-[var(--text)]">
              <p>
                <strong>Робочий простір</strong> для таргетологів і невеликих агенцій, які залучають клієнтів на себе
              </p>
              <p>
                Для тих, хто вже працює з лід-формами та стандартним лідогеном, але впирається в одне й те саме:
              </p>
              <ul className="list-disc space-y-2 pl-6 marker:text-[var(--accent)]">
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
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0088cc] px-7 py-4 text-sm font-semibold text-white shadow-[0_5px_0_#006fa3] shadow-[0_12px_30px_-8px_rgba(0,136,204,0.35)] transition-all duration-250 hover:bg-[#006fa3] active:translate-y-[3px] active:shadow-[0_2px_0_#005a8a]"
            >
              <Send className="h-4 w-4" fill="currentColor" />
              Отримати доступ до Telegram
            </a>
            </div>

            <p className="mt-5 text-center text-xs leading-relaxed text-[var(--text-muted)]">
              «Без безкоштовних курсів з налаштування реклами й порад для новачків».
            </p>
          </div>
        </div>
    </SiteLayout>
  );
}
