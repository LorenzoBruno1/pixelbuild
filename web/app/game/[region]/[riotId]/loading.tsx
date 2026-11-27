"use client";
import { useParams } from "next/navigation";
import { Header } from "@/components/Header";
import { IntroSkeleton } from "@/components/Draft";
import { parseRiotId } from "@/lib/regions";

/** The typed Riot ID lands in the header (view transition), and the face-off slots wait for the champions. */
export default function Loading() {
  const { region, riotId } = useParams<{ region: string; riotId: string }>();
  const id = parseRiotId(decodeURIComponent(riotId));
  return (
    <>
      <Header riotId={id ? `${id.name}#${id.tag}` : undefined} region={region} />
      <IntroSkeleton />
    </>
  );
}
