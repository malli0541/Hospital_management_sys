import "@fontsource-variable/inter";
import "./style.css";
export const metadata = {
  title: "MedOps360 | Hospital operations",
  description:
    "Manage patient flow, hospital resources and finances in one workspace.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
