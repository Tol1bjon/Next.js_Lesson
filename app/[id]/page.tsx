import React from 'react';
import { Data } from '../data';
import Link from 'next/link';

const Page = async({params}: any) => {
    const {id} = await params

    const user = Data.find((e: any) => e.id == id)

    return (
        <div>
            <h1>{user?.name}</h1>
            <h1>{user?.age}</h1>
            <h1>{user?.id}</h1>
            <button className='p-[5px] border border-white rounded-2xl'><Link href={'/'}>Back</Link></button>
        </div>
    );
}

export default Page;
