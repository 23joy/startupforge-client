'use client'
import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';
import Profile from './Profile';
import { authClient } from '@/lib/auth-client';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const { data: session } = authClient.useSession()
    //console.log(session)
    const user = session?.user

    const handleLogOut = async () => {
        await authClient.signOut();
    }
    const pathname = usePathname()
    if (pathname.includes('deshboard')) {
        return null
    }

    return (
        <div className='flex justify-between items-center p-5'>
            <div className='font-bold text-2xl text-emerald-300'>Startup<span className='text-cyan-600'>Forge</span></div>
            {user ? <>
                <div className='flex justify-between items-center gap-8'>
                    <div>
                        <Link href={'/deshboard'}>Deshboard</Link>
                    </div>
                    <div>
                        <Link href='/signIn'>
                            <Button onClick={handleLogOut} type='button'>LogOut</Button>
                        </Link>
                    </div>
                    <div>
                        <Profile></Profile>
                    </div>
                </div>
            </> :
                <>
                    <div className="flex gap-2 items-center">
                        <div className='flex justify-between gap-5'>
                            <Link href={'/'}>Home</Link>
                            <Link href={'/startups'}>Browse Startups</Link>
                            <Link href={'/opportunities'}>Browse Opportunities</Link>
                        </div>
                        <div>
                            <Link href={'/signIn'}>
                                <Button type='button'>LogIn</Button>
                            </Link>
                        </div>
                    </div>
                </>

            }
        </div>
    );
};

export default Navbar;