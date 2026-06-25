
"use client"
import { Card, Input, Button, TextField, Label, FieldError, Description } from "@heroui/react";
import { useState } from "react";
import { select, SelectItem, } from "@heroui/react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const SignUpPage = () => {
    const [role, setRole] = useState("founder");
    const onSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        // Convert FormData to plain object
        formData.forEach((value, key) => {
            data[key] = value.toString();
        });
        alert(`Form submitted with: ${JSON.stringify(data, null, 2)}`);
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
                    <form  onSubmit={onSubmit}>
                        {/* Name */}
                        <TextField isRequired>
                            <Label className="text-cyan-500">Name</Label>
                            <Input type="name"
                                name="name"
                                className={'w-full mb-3'}
                                placeholder="Enter your name"
                                variant="bordered"
                                classNames={{
                                    inputWrapper:
                                        "border-cyan-500/30 hover:border-cyan-400 bg-[#081B29]",
                                }} />
                        </TextField>
                        {/* Email */}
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
                        <TextField isRequired>
                            <Label className="text-cyan-500">Image file</Label>
                            <Input type="file"
                                name="file"
                                className={'mb-3'}
                                label="Profile Image"
                                variant="bordered"
                            />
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
                        <div className="space-y-2">

                            <label className="text-white font-medium ">
                                Select Role
                            </label>

                            <select
                                name="role"
                                className="w-full rounded-xl border border-cyan-500/30 bg-[#081B29] px-4 py-3 text-white outline-none focus:border-cyan-400"
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Choose your role
                                </option>

                                <option value="founder">
                                    Founder
                                </option>

                                <option value="collaborator">
                                    Collaborator
                                </option>
                            </select>
                        </div>
                        {/* Register Button */}
                        <Button fullWidth size="lg" className="bg-gradient-to-r from-[#40E0D0] to-[#0A6FAF] text-white font-semibold mt-3" > Register </Button>
                        <p className="text-center text-gray-400 text-sm"> Already have an account?
                            <Link href={'/signIn'} className="text-[#40E0D0] cursor-pointer ml-1 hover:underline"> Login </Link>
                        </p>
                    </form>
                    <div className=" w-full max-w-xs ">
                        <Button className="w-full mt-3" variant="tertiary">
                            <Icon icon="devicon:google" />
                            Sign in with Google
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default SignUpPage;