import Link from 'next/link';

export default async function Home() {
  return (
    <div className='flex flex-col'>
      <header className='flex flex-row'>
        <section className='m-2'>
          <p>ΩΣΤ Omega Sigma Tau</p>
        </section>
        <section className='m-2'>
          <Link href='/years'>History</Link>
        </section>
        <section className='m-2'>
          <Link href='/search'>Directory</Link>
        </section>
      </header>
      <main className='min-h-screen flex-1 flex flex-row bg-gray-900'>
      </main>
    </div>
  );
}
