import type { Metadata } from "next";
import View from "@/components/site/About";

export const metadata: Metadata = { title: "Hakkında", alternates: { canonical: "/hakkinda" } };
export default function Page() { return <View />; }
