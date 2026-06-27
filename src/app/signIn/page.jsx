"use client";
import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import { Button, Card, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { redirect } from "next/navigation";
export function SignInPage() {
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const user = Object.fromEntries(formData.entries())
        console.log(user)
        const { data, error } = await authClient.signIn.email({
            email: user.email,
            password: user.password,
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
                        <p className="text-gray-400 mt-2"> Welcome Back</p>
                    </div>
                    <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
                        <TextField
                            isRequired
                            name="email"
                            type="email"
                        >
                            <Label>Email</Label>
                            <Input placeholder="john@example.com" />
                            <FieldError />
                        </TextField>
                        <TextField
                            isRequired
                            name="password"
                            type="password"

                        >
                            <Label>Password</Label>
                            <Input placeholder="Enter your password" />
                            <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                            <FieldError />
                        </TextField>

                        <div className="">
                            <Button type="submit" className={'w-full'}>
                                Login
                            </Button>
                            <p className="text-center text-gray-400 text-sm"> Already have an account?
                                <Link href={'/signUp'} className="text-[#40E0D0] cursor-pointer ml-1 hover:underline"> registration </Link>
                            </p>
                        </div>
                    </Form>
                    <p className="text-center font-extrabold m-3">or continue with</p>
                    <Button onClick={handleGoogleSingIn} className="w-full mt-3" variant="tertiary">
                        <Icon icon="devicon:google" />
                        Sign in with Google
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default SignInPage;