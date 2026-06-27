
import { auth } from "@/lib/auth";
import { Bars, Bell, ChartBar, Envelope, Gear, House, Magnifier, Person } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";

export default async function DeshboardSidebar() {

    const session = await auth.api.getSession({
        headers: await headers()
    })
    const user=session?.user
    const role=user?.role
    //console.log(user)

    const deshboardItem = {
        founder: [
            { icon: ChartBar, label: "Overview", link: '/deshboard/founder' },
            { icon: ChartBar, label: "My Startup", link: '/deshboard/founder/startup' },
            { icon: ChartBar, label: "Add Opportunities", link: '/deshboard/founder/opportunities' },
            { icon: ChartBar, label: "Manage Opportunities", link: '/deshboard/founder/manageOpportunities' },
            { icon: ChartBar, label: "Applications", link: '/deshboard/founder/application' },
        ],
        collaborator: [
            { icon: ChartBar, label: "Overview", link: 'deshboard/collaborator' },
            { icon: ChartBar, label: "My Applications", link: 'deshboard/collaborator/applications' },
            { icon: ChartBar, label: "Profile", link: 'deshboard/collaborator/profile' },
        ],
        admin: [
            { icon: ChartBar, label: "Overview", link: 'deshboard/admin' },
            { icon: ChartBar, label: "Manage Users", link: 'deshboard/admin/users' },
            { icon: ChartBar, label: "Manage Startups", link: 'deshboard/admin/managestartups' },
            { icon: ChartBar, label: "Transactions", link: 'deshboard/admin/transactions' },
        ]
    }

    const navItems=deshboardItem[role]
    console.log(navItems)

    // const navItems = [
    //     // { icon: House, label: "Home" },
    //     // { icon: Magnifier, label: "Browse Startups" },
    //     // { icon: Bell, label: "Startup Details" },
    //     // { icon: Envelope, label: "Browse Opportunities" },
    //     // { icon: Person, label: "Login" },
    //     // { icon: Gear, label: "Register" },
    // ];

    return (
        <Drawer>
            <Button variant="secondary" className={'hidden'}>
                <Bars />
                Menu
            </Button>

            <nav className="flex flex-col gap-1 w-[200px] border border-right-1 pt-5">
                {/* <Image
                src={'logo'}
                alt="logo"
                height={'100'}
                width={'100'}
                className="h-10"
                ></Image> */}
                {navItems.map((item) => (
                    <button
                        key={item.label}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                        type="button"
                    >
                        <item.icon className="size-5 text-muted" />
                        {item.label}
                    </button>
                ))}
            </nav>
            <Drawer.Backdrop>
                <Drawer.Content placement="left">
                    <Drawer.Dialog>
                        <Drawer.CloseTrigger />
                        <Drawer.Header>
                            <Drawer.Heading>Navigation</Drawer.Heading>
                        </Drawer.Header>
                        <Drawer.Body>
                            <nav className="flex flex-col gap-1 w-[200px] border border-right-1">
                                {navItems.map((item) => (
                                    <button
                                        key={item.label}
                                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                                        type="button"
                                    >
                                        <item.icon className="size-5 text-muted" />
                                        {item.label}
                                    </button>
                                ))}
                            </nav>
                        </Drawer.Body>
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </Drawer>
    );
};
