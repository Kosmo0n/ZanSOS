import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Заңгерлік SOS-карта — Қазақстандағы жедел құқықтық көмек",
  description:
    "Құқықтық SOS-навигатор, заңгерлік карта және Қазақстандағы тексерілген мамандардан жедел заң көмегі.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="kk">
      <body>{children}</body>
    </html>
  );
}
