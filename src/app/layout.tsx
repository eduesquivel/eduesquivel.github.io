import type { Metadata } from "next";
// import { Roboto } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// const RobotoFont = Roboto({
// 		variable: "--font-roboto",
// });

const MonaspaceFont = localFont({
		src: "../../public/fonts/Monaspace\ Neon/Monaspace\ Neon\ Var.woff2"
});


export const metadata: Metadata = {
  title: "eduesquivel",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
	<>
		<html lang="en" className={`${MonaspaceFont.className}`}>
		  <body>
			{children}
		  </body>
		</html>
	</>
  );
}
