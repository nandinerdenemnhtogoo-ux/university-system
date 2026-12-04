import "./globals.css";
import Providers from "./providers";
import AppShell from "../components/AppShell";

export const metadata = {
  title: "Их сургуулийн хичээлийн удирдлагын систем",
  description: "M.SW322 Веб систем ба технологи — лаборатори №1–6"
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}