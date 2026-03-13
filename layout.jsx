export const metadata = {
  title: "Elite State Construction LLC",
  description: "Professional remodeling, home additions, and concrete services in the CSRA.",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
