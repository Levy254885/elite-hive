import type { Metadata } from "next";
import { CategoryRows, HomeHero, HomeNews, HomeServices, SelectedWork, Strengths, TopicsBar, WhoWeAre } from "@/components/Home";
import { CtaBand } from "@/components/Sections";
import { listPublished } from "@/lib/posts";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "Elite Hive Kenya | Beyond Vision. Beyond Limits." },
  alternates: { canonical: "/" },
};

export default async function Home() {
  const posts = await listPublished(40);
  return (
    <>
      <HomeHero lead={posts[0]} />
      <TopicsBar />
      <HomeNews posts={posts} />
      <CategoryRows posts={posts} />
      <WhoWeAre />
      <HomeServices />
      <SelectedWork />
      <Strengths />
      <CtaBand />
    </>
  );
}
