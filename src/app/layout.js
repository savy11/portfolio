import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-primary",
});

export const metadata = {
  title: "Shubham Kumar | Senior PHP Developer & Full Stack Architect",
  description: "Discover the exceptional web development and backend engineering skills of Shubham Kumar, Senior PHP Developer with 9+ years of experience. Explore a portfolio showcasing expertise in Laravel, CodeIgniter, Node.js, AWS, React, Next.js, and API integrations.",
  keywords: "shubham, shubham kumar, portfolio, web development, website redesign, SEO, Laravel, PHP Developer, Symfony, UI/UX, Frontend, Backend, Full Stack",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`dark-theme ${plusJakartaSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
