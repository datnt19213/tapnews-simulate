import React from 'react';

import Link from 'next/link';

import { FlexLayout } from '@/components/customs';
import { AuthFooter } from '@/features/auth/components/footer';

type Props = {
	children: React.ReactNode;
};

const Layout: React.FC<Props> = ({children}) => {
	return (
		<div className="z-3 flex max-h-dvh h-screen w-full flex-1 flex-col items-center overflow-x-hidden bg-black">
			<Link
				href="/"
				className="flex items-center relative mt-0.5 md:mt-0 w-auto px-10 py-8 md:w-full text-white"
			>
				Daily Dev
			</Link>
			<div className="flex h-full w-full flex-grow flex-col flex-wrap justify-center px-4 sm:flex-row sm:gap-10 sm:px-6">
				<FlexLayout
					direction="col"
					justify="between"
					className="max-w-[26.25rem] rounded-[16px] sm:max-w-[30rem] z-[1]"
				>
					<div className='h-fit w-full'>{children}</div>
					<AuthFooter />
				</FlexLayout>
			</div>
		</div>
	);
};

export default Layout;
