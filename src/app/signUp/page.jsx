
"use client"
import { Card,Select, Input, Button, TextField, Label, FieldError, Description, ListBox } from "@heroui/react";
import { useState } from "react";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";



const SignUpPage = () => {
    const [role, setRole] = useState("founder");

    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const user = Object.fromEntries(formData.entries())
        console.log(user)
        const { data, error } = await authClient.signUp.email({
            name: user.name,
            password: user.password,
            email: user.email,
            image: user.image,
            role: user.role,
            plan:'free',
            
        })
        if(data){
            redirect('/')
        }
    };
    const handleGoogleSingIn = async () => {
        await authClient.signIn.social({
            provider: "google"
        });

    };
    return (
        <div className="min-h-screen bg-[#081B29] flex items-center justify-center px-4 py-10">
            <Card className="w-full max-w-md bg-[#112240] border border-cyan-500/20 shadow-2xl">
                <div className="p-8"> {/* Logo */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold">
                            <span className="text-[#40E0D0]">Startup</span>
                            <span className="text-[#0A6FAF]">Forge</span>
                        </h1>
                        <p className="text-gray-400 mt-2"> Create your account </p>
                    </div>
                    <form onSubmit={onSubmit}>
                        {/* Name */}
                        <TextField
                            isRequired
                            type="name"
                            name="name"
                            validate={(value) => {
                                if (value.length < 3) {
                                    return "Name must be at least 3 characters";
                                }
                                return null;
                            }}
                        >
                            <Label className="text-cyan-600">Name</Label>
                            <Input placeholder="John Doe" variant="secondary" className={'rounded-xl'} />
                            <FieldError />
                        </TextField>
                        <TextField
                            isRequired
                            name="email"
                            type="email"
                            className={'mb-3'}
                            validate={(value) => {
                                if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                                    return "Please enter a valid email address";
                                }
                                return null;
                            }}
                        >
                            <Label className="text-cyan-500">Email</Label>
                            <Input placeholder="john@example.com" />
                            <FieldError />
                        </TextField>


                        {/* Image Upload */}
                        <TextField isRequired
                            name="image"
                            type='url'
                        >
                            <Label>Photo_URL</Label>
                            <Input placeholder='Your image url' variant='secondary' className={'rounded-none'} />
                            <FieldError />
                        </TextField>

                        {/* Password */}
                        <TextField
                            isRequired
                            minLength={8}
                            name="password"
                            className={'mb-3'}
                            type="password"
                            validate={(value) => {
                                if (value.length < 8) {
                                    return "Password must be at least 8 characters";
                                }
                                if (!/[A-Z]/.test(value)) {
                                    return "Password must contain at least one uppercase letter";
                                }
                                if (!/[0-9]/.test(value)) {
                                    return "Password must contain at least one number";
                                }
                                return null;
                            }}
                        >
                            <Label className="text-cyan-500">Password</Label>
                            <Input placeholder="Enter your password" />
                            <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                            <FieldError />
                        </TextField>


                        {/* Role Selection */}
                        <Select isRequired className="w-full" name="role" placeholder="Select a role">
                            <Label className="text-cyan-600">Select Role</Label>
                            <Select.Trigger>
                                <Select.Value />
                                <Select.Indicator />
                            </Select.Trigger>
                            <Select.Popover>
                                <ListBox>
                                    <ListBox.Item id="founder" textValue="founder">
                                        founder
                                        <ListBox.ItemIndicator />
                                    </ListBox.Item>
                                    <ListBox.Item id="collaborator" textValue="collaborator">
                                        collaborator
                                        <ListBox.ItemIndicator />
                                    </ListBox.Item>
                                    
                                </ListBox>
                            </Select.Popover>
                            <FieldError />
                        </Select>
                        {/* Register Button */}
                        <Button type="submit" onSubmit={onSubmit} fullWidth size="lg" className="bg-gradient-to-r from-[#40E0D0] to-[#0A6FAF] text-white font-semibold mt-3" > Register </Button>
                        <p className="text-center text-gray-400 text-sm"> Already have an account?
                            <Link href={'/signIn'} className="text-[#40E0D0] cursor-pointer ml-1 hover:underline"> Login </Link>
                        </p>
                    </form>
                    <p className="text-center m-3 font-extrabold">or continue with</p>
                    <Button onClick={handleGoogleSingIn} className="w-full mt-3" variant="tertiary">
                        <Icon icon="devicon:google" />
                        Sign in with Google
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default SignUpPage;