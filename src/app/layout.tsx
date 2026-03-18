import './globals.css';

import type { Metadata } from 'next';

import NonHyration from '@/components/customs/NonHydration';
import { QueryProvider } from '@/providers/query-client';
import { ThemeProvider } from '@/providers/theme';
import { Wrapper } from '@/providers/wrapper';

export const metadata: Metadata = {
	title: "Home",
	description: "Home page",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body suppressHydrationWarning className={`antialiased`}>
				<NonHyration>
					<QueryProvider>
						<ThemeProvider>
							<Wrapper>{children}</Wrapper>
						</ThemeProvider>
					</QueryProvider>
				</NonHyration>
			</body>
		</html>
	);
}
