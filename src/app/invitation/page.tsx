import type { Metadata } from "next";
import Image from "next/image";
import { Send } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

export const metadata: Metadata = {
  title: "LUKINA | PRO LEADGEN",
  description:
    "Робочий простір для таргетологів і невеликих агентств, які системно залучають клієнтів.",
  openGraph: {
    title: "LUKINA | PRO LEADGEN — Hanna Lukina",
    description:
      "Робочий простір для таргетологів і невеликих агентств, які системно залучають клієнтів.",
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
                <strong>Робочий простір</strong> для таргетологів і невеликих агентств, які системно залучають клієнтів.
              </p>
              <p>
                Тут ми розбираємо лідген як частину позиціонування та продажів, а не лише як налаштування реклами.
              </p>
              <p>
                Для тих, хто вже працює з лід-формами та рекламою, але стикається із ситуаціями:
              </p>
              <ul className="list-disc space-y-2 pl-6 marker:text-[var(--accent)]">
                <li>заявки є, але потенційні клієнти складно приймають рішення;</li>
                <li>перед знайомством просять кейси, порівнюють ціни й не бачать цінності послуги;</li>
                <li>рекламний трафік не створює впевненість у спеціалісті ще до першого контакту.</li>
              </ul>
              <p>
                Ми показуємо логіку смислових воронок: від рекламного повідомлення до заявок і подальшого продажу. Клієнт має знайомитися з вашим підходом, аргументами й рівнем експертизи ще до першої розмови.
              </p>
              <p>
                Простір відкритий для фахівців із середнім чеком від $800, готових змінити не рекламний інструмент, а саму модель залучення клієнта.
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

            <p className="mt-5 text-center text-sm leading-relaxed text-[var(--text-muted)]">
              Фокус — практика для фахівців середнього та преміум-сегмента, а не базові інструкції з налаштування реклами.
            </p>
          </div>
        </div>
    </SiteLayout>
  );
}
