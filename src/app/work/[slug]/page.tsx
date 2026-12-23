import type { Metadata } from "next";
import { CasePage, caseMetadata } from "@/components/case/case-page";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = PageProps<"/work/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return caseMetadata((await params).slug, "full");
}

export default async function WorkPage({ params }: Props) {
  return <CasePage slug={(await params).slug} length="full" />;
}
