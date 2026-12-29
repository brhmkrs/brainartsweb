import type { Metadata } from "next";
import View from "@/components/site/Features";

export const metadata: Metadata = { title: "Özellikler", alternates: { canonical: "/ozellikler" } };
export default function Page() { return <View />; }
