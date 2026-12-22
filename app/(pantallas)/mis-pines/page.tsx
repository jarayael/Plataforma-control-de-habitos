import type { Metadata } from "next";
import { PinsScreen } from "@/components/PinsScreen";

export const metadata: Metadata = { title: "pinbox · Mis pines" };

export default function Page() {
  return <PinsScreen />;
}
