import type { Metadata, Viewport } from "next";
import { Vazirmatn, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layouts/Header";
import Footer from "@/components/Layouts/Footer";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ViewProvider } from "@/contexts/ViewContext";
import { ToastContainer } from "react-toastify";
import { ReactionProvider } from "@/contexts/ReactionContext";
import { MenuProvider } from "@/contexts/MenuContext";
import Menu from "@/components/Layouts/Headers/menu";

const vazirMatn = Vazirmatn({ subsets: ["arabic"], display: "swap", preload: true, adjustFontFallback: true });
const poppins = Poppins({ subsets: ["latin"], display: "swap", variable: "--font-poppins", weight: ["500"] });

export const metadata: Metadata = {
	metadataBase: new URL("https://kedt.ir"),
	title: {
		default: "KEDT | کیارش اقبالی، طراح و توسعه‌دهنده وب",
		template: "%s | KEDT",
	},
	description: "وب‌سایت شخصی کیارش اقبالی؛ طراحی و توسعه وب‌سایت‌های مدرن با React، Next.js، TypeScript، Node.js و Express.js، همراه با راهکارهای WordPress و WooCommerce.",
	keywords: [
		"کیارش اقبالی",
		"KEDT",
		"طراحی سایت",
		"طراحی سایت فروشگاهی",
		"طراحی سایت شرکتی",
		"توسعه وب",
		"طراحی سایت وردپرس",
		"Next.js",
		"React",
		"Node.js",
		"Express.js",
		"REST API",
		"MySQL",
		"MongoDB",
		"WooCommerce",
		"SEO",
	],
	applicationName: "KEDT",
	creator: "کیارش اقبالی",
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		locale: "fa_IR",
		url: "https://kedt.ir",
		siteName: "KEDT",
		title: "KEDT | کیارش اقبالی، طراح و توسعه‌دهنده وب",
		description: "نمونه‌کارها، مهارت‌ها و خدمات طراحی و توسعه وب‌سایت با فناوری‌های مدرن فرانت‌اند، بک‌اند و فروشگاه اینترنتی.",
	},
	twitter: {
		card: "summary_large_image",
		title: "KEDT | کیارش اقبالی",
		description: "طراحی و توسعه وب‌سایت‌های مدرن، واکنش‌گرا و فروشگاهی.",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true, "max-image-preview": "large" },
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f4f7ff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0b1020" },
	],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="fa" dir="rtl" className={`${vazirMatn.className} ${poppins.variable} h-full antialiased`} suppressHydrationWarning>
            <body className="site-shell" data-theme="light">
                <ThemeProvider>
                    <ToastContainer
                        position="top-center"
                        autoClose={3000}
                        hideProgressBar={false}
                        newestOnTop
                        closeOnClick
                        rtl={true}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                    />
                    <ViewProvider>
                        <ReactionProvider>
                            <MenuProvider>
                                <Menu />
                                <Header />
                                {children}
                                <Footer />
                            </MenuProvider>
                        </ReactionProvider>
                    </ViewProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
