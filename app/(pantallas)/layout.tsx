import { AppShell } from "@/components/AppShell";

/** El cielo y el encabezado no se vuelven a montar al cambiar de pantalla. */
export default function PantallasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
