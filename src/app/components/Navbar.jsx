'use client'

import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';
import Profile from './Profile';

const Navbar = () => {

    return (
        <div className='flex justify-between items-center p-5'>
            <div className='font-bold text-2xl text-emerald-300'>Startup<span className='text-cyan-600'>Forge</span></div>
            <div className="flex gap-2 items-center">
                <div className='flex justify-between gap-5'>
                    <Link href={'/'}>Home</Link>
                    <Link href={'/startups'}>Browse Startups</Link>
                    <Link href={'/opportunities'}>Browse Opportunities</Link>
                </div>
                <div>
                    <Button href={'/'}>Login</Button>
                </div>
            </div>
            <div>
               <Profile></Profile>
            </div>
        </div>
    );
};

export default Navbar;