export const metadata = {
  title: "Vinilos App",
  description: "App para gestionar vinilos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}