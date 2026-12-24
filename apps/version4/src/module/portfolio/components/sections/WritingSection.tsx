"use client";

import type { PostItem } from "../../data/types";
import { DemoLink } from "../demo";
import { SectionHeading } from "./SectionHeading";

interface WritingSectionProps {
  posts: PostItem[];
  heading: string;
  moreLabel: string;
  /** 블로그 주소. 없으면 "전체 글 보기"를 숨긴다 */
  moreHref?: string;
}

/** 글도 데모처럼 옆 패널에서 열어, 포트폴리오를 보면서 읽을 수 있게 한다 (좁은 화면은 새 탭) */

export function WritingSection({ posts, heading, moreLabel, moreHref }: WritingSectionProps) {
  if (!posts.length) return null;
  return (
    <section>
      <SectionHeading>{heading}</SectionHeading>
      <ul>
        {posts.map((p) => (
          <li key={p.href + p.title}>
            <DemoLink
              href={p.href}
              title={p.title}
              subtitle={p.createdAt}
              className="flex justify-between gap-4 py-2 transition-colors hover:text-amber"
            >
              <span>{p.title}</span>
              <time dateTime={p.createdAt} className="whitespace-nowrap text-[13px] tabular-nums text-ink-2">
                {p.createdAt}
              </time>
            </DemoLink>
          </li>
        ))}
      </ul>
      {moreHref && (
        <p className="mt-2 text-[13px] text-ink-2">
          <DemoLink
            className="underline decoration-ink-3 underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
            href={moreHref}
            title="Blog"
            subtitle={moreLabel}
          >
            {moreLabel} ↗
          </DemoLink>
        </p>
      )}
    </section>
  );
}
