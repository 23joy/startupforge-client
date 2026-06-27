import React from 'react';
import {ArrowRightFromSquare, Gear, Persons} from "@gravity-ui/icons";
import {Avatar, Button, Dropdown, Label} from "@heroui/react";
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';



const Profile = () => {
        const { data: session } = authClient.useSession()
        const user = session?.user
         const handleLogOut=async()=>{
        await authClient.signOut();

    }
    return (
        <div>
             <Dropdown>
                    <Dropdown.Trigger className="rounded-full">
                        <Avatar>
                            <Avatar.Image
                                alt="image"
                                src={user?.image}
                            />
                            <Avatar.Fallback delayMs={600}>{user?.name.charAt(0)}</Avatar.Fallback>
                        </Avatar>
                    </Dropdown.Trigger>
                    <Dropdown.Popover>
                        <div className="px-3 pt-3 pb-1">
                            <div className="flex items-center gap-2">
                                <Avatar size="sm">
                                    <Avatar.Image
                                        alt="Jane"
                                        src={user?.image}
                                    />
                                    <Avatar.Fallback delayMs={600}>{user?.name.charAt(0)}</Avatar.Fallback>
                                </Avatar>
                                <div className="flex flex-col gap-0">
                                    <p className="text-sm leading-5 font-medium">{user?.name}</p>
                                    <p className="text-xs leading-none text-muted">{user?.email}</p>
                                </div>
                            </div>
                        </div>
                        <Dropdown.Menu>
                            <Dropdown.Item id="dashboard" textValue="Dashboard">
                                <Link href={'/deshboard'}>
                                <Label >Dashboard</Label>
                                </Link>
                            </Dropdown.Item>
                            <Dropdown.Item id="profile" textValue="Profile">
                                <Label>Profile</Label>
                            </Dropdown.Item>
                            <Dropdown.Item id="logout" textValue="Logout" variant="danger">
                                <div className="flex w-full items-center justify-between gap-2">
                                    <Button onClick={handleLogOut}>Log Out</Button>
                                    <ArrowRightFromSquare className="size-3.5 text-danger" />
                                </div>
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown.Popover>
                </Dropdown>
        </div>
    );
};

export default Profile;