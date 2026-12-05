import Link from 'next/link';

function MainHeader() {
  return (
    <header className='flex flex-row items-center justify-between'>
      <section className='flex flex-row'>
        <h6 className='font-[GFS_Didot] p-4'>ΩΣΤ</h6>
        <h6 className='p-4'>Omega Sigma Tau Directory</h6>
      </section>
      <nav className='flex flex-row'>
        <Link className='p-4' href='/'>Home</Link>
        <Link className='p-4' href='/years'>History</Link>
        <Link className='p-4' href='/search'>Search</Link>
      </nav>
    </header>
  );
}

export default MainHeader;
