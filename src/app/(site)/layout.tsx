import { Header } from "@/components/layout/header";
import { WeatherLayer } from "@/components/weather/weather-layer";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <WeatherLayer />
      <Header />
      <main className="relative z-2">{children}</main>
    </>
  );
}
