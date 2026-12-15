import type { Metadata } from "next";
import Link from "next/link";
import { legalInfo } from "@/data/legal";
import type { TermsBlock } from "@/data/terms";
import {
  communityTermsCompanyNote,
  communityTermsEnactedNote,
  communityTermsPreamble,
  communityTermsSections,
} from "@/data/community-terms";

export const metadata: Metadata = {
  title: "利用規約 | Line Creator Works＋",
  description: `${legalInfo.companyName}が運営するLine Creator Works＋の利用規約です。`,
  robots: { index: true, follow: true },
};

function TermsBlockView({ block }: { block: TermsBlock }) {
  if (block.type === "paragraph") {
    return <p>{block.text}</p>;
  }

  if (block.type === "numbered") {
    return (
      <ol
        className="list-decimal space-y-3 pl-5 marker:text-white/40"
        start={block.start}
      >
        {block.items.map((item) => (
          <li key={item} className="pl-1">
            {item}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ul className="space-y-3 border-l border-white/10 pl-4 md:pl-5">
      {block.items.map((item) => {
        const isClause = item.key.startsWith("(");
        return (
          <li key={`${item.key}-${item.text.slice(0, 24)}`}>
            {isClause ? (
              <p>
                <span className="mr-2 text-white/45">{item.key}</span>
                {item.text}
              </p>
            ) : (
              <div className="space-y-1">
                <p>
                  <span className="font-medium text-white/80">「{item.key}」</span>
                  <span className="text-white/70">とは、{item.text}</span>
                </p>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Lステップ申込フォーム等から直接開く想定の LCW＋ 利用規約ページ。
 * LPのヘッダー／フッター／TOP導線は出さず、LINE内ブラウザの×で閉じる想定。
 */
export default function CommunityTermsPage() {
  return (
    <main className="relative min-h-[100svh] bg-black pb-16 pt-10 md:pb-24 md:pt-14">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-line-green/5 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-5 md:px-8">
        <p className="text-sm font-medium tracking-widest text-line-green uppercase">
          Legal
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
          Line Creator Works＋利用規約
        </h1>
        <p className="mt-5 text-[15px] leading-[1.9] text-white/60 md:text-base md:leading-[1.95]">
          {communityTermsPreamble}
        </p>

        <div className="mt-10 space-y-10 md:mt-12 md:space-y-12">
          {communityTermsSections.map((section) => (
            <section key={section.title}>
              <h2 className="text-base font-bold leading-snug text-white md:text-lg">
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-[1.9] text-white/70 md:text-base md:leading-[1.95]">
                {section.blocks.map((block, index) => (
                  <TermsBlockView
                    key={`${section.title}-${block.type}-${index}`}
                    block={block}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 space-y-2 border-t border-white/10 pt-8 text-sm whitespace-pre-line text-white/45">
          {communityTermsEnactedNote}
        </div>

        <p className="mt-6 text-sm leading-relaxed whitespace-pre-line text-white/50">
          {communityTermsCompanyNote}
        </p>

        <p className="mt-6 text-sm leading-relaxed text-white/50">
          個人情報の取扱いについては、別途
          <Link
            href="/privacy-policy"
            className="mx-1 text-line-green underline-offset-2 transition hover:underline"
          >
            プライバシーポリシー
          </Link>
          をご確認ください。
        </p>
      </div>
    </main>
  );
}
