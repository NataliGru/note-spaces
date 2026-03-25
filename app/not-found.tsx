import Link from 'next/link';

import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <main className='flex h-full flex-col items-center justify-center gap-2'>
      {/* <FaceFrownIcon className="w-10 text-gray-400" /> */}
      <h2 className=''>404 Not Found</h2>
      <p>Could not find the requested invoice.</p>
      <Link href='/'>
        <Button variant={'destructive'}>Go Back</Button>
      </Link>
    </main>
  );
}
