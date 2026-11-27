import { Header } from "@/components/Header";
import { ButtonLink, StatePanel } from "@/components/StatePanel";

export default function NotFound() {
  return (
    <>
      <Header />
      <StatePanel title="Page not found">
        <p>This page doesn&apos;t exist. Search a Riot ID above, or start from a champion.</p>
        <ButtonLink href="/build" primary>Pick a champion</ButtonLink>
      </StatePanel>
    </>
  );
}
