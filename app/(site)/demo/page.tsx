import type { Metadata } from "next";
import View from "@/components/site/DemoForm";

export const metadata: Metadata = { title: "Demo talep et", alternates: { canonical: "/demo" } };
export default function Page() { return <View />; }
