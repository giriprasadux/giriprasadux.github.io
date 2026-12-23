import type { Metadata } from "next";
import { CasePage, caseMetadata } from "@/components/case/case-page";
import { quickCases } from "@/content/projects";

export const dynamicParams = false;

/** Only studies that have a quick read get this page. */
export function generateStaticParams() {
  return Object.keys(quickCases).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return caseMetadata((await params).slug, "quick");
}

export default async function QuickPage({ params }: Props) {
  return <CasePage slug={(await params).slug} length="quick" />;
}
