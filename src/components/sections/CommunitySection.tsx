"use client";

import { communityFeatures } from "@/data/content";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/AnimatedSection";
import {
  SectionWrapper,
  SectionHeader,
} from "@/components/shared/SectionWrapper";

/**
 * コミュニティセクション
 */
export function CommunitySection() {
  return (
    <SectionWrapper atmosphere="glow-right">
      <AnimatedSection>
        <SectionHeader
          label="Community"
          title={
            <>
              一人じゃない。
              <br className="md:hidden" />
              仲間と一緒に成長する
            </>
          }
          description={
            <>
              受講期間中は、仲間と情報交換できる場があります。
              <br />
              卒業後は、卒業生限定のLine Creator Works＋で学びとつながりを続けられます。
            </>
          }
        />
      </AnimatedSection>

      <StaggerContainer className="grid gap-6 md:grid-cols-3">
        {communityFeatures.map((feature, index) => (
          <StaggerItem key={feature.title}>
            <div
              className="card-border-flow relative h-full overflow-hidden rounded-3xl border border-white/10 bg-card p-8"
              style={{ animationDelay: `${index * 1.4}s` }}
            >
              <span className="absolute top-6 right-6 text-6xl font-bold text-white/5">
                0{index + 1}
              </span>
              <h3 className="relative text-lg font-bold text-white">
                {feature.title}
              </h3>
              <p className="relative mt-4 leading-relaxed text-white/60">
                {feature.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
