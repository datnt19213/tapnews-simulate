import Link from 'next/link';

import { FlexLayout } from '@/components/customs/FlexLayout';

export default function NotFound() {
  return (
    <FlexLayout direction="col" align="center" justify="center" className="w-full h-full">
      <span className="text-[200px] font-bold text-[#000000] dark:text-white leading-[150px]">404</span>
      <span className="text-[30px] font-bold text-[#000000] dark:text-white mt-1">Why are you here?</span>
      <span className="text-[15px] font-light text-[#000000] dark:text-white my-2">You’re not supposed to be here.</span>
      <Link href="/" className="text-[15px] font-semibold bg-[#000000] dark:bg-white text-white dark:text-[#000000] h-10 mt-2 rounded-[12px] px-4 flex items-center justify-center">Go home</Link>
    </FlexLayout>
  );
}
