"use client";
import { useEffect, useState } from "react";
import { use } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Page(props) {
	const params = use(props.params);
	const router = useRouter();
	const [profileData, setProfileData] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchProfileData = async () => {
			try {
				const res = await axios.get("/api/auth/profile");
				setProfileData(res.data.data);
			} catch (error) {
				console.error("Error fetching profile data:", error);
				router.push("/admin");
			} finally {
				setLoading(false);
			}
		};

		if (params.id) {
			fetchProfileData();
		}
	}, [params.id, router]);

	if (loading) {
		return <div className='container mx-auto p-4 text-center'>Loading...</div>;
	}

	if (!profileData) {
		return (
			<div className='container mx-auto p-4 text-center'>Profile not found</div>
		);
	}

	return (
		<div className='container mx-auto p-4 flex items-center justify-center min-h-[70vh]'>
			<div className='max-w-md w-full bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 p-8'>
				<div className='flex flex-col items-center mb-6'>
					<Avatar className='h-24 w-24 mb-4 border-2 border-primary'>
						<AvatarImage
							src={profileData.avatar || ""}
							alt={profileData.full_name}
						/>
						<AvatarFallback className='text-3xl bg-primary text-primary-foreground'>
							{profileData.full_name?.charAt(0).toUpperCase() || "U"}
						</AvatarFallback>
					</Avatar>
					<h1 className='text-3xl font-bold text-gray-900 dark:text-white'>
						Profile Details
					</h1>
					<p className='text-gray-500 dark:text-gray-400'>
						Manage your account information
					</p>
				</div>

				<div className='space-y-4'>
					<div className='flex justify-between py-2 border-b border-gray-50 dark:border-gray-800'>
						<span className='font-medium text-gray-500 dark:text-gray-400'>
							User ID
						</span>
						<span className='text-gray-900 dark:text-gray-200 font-mono text-sm'>
							{profileData._id}
						</span>
					</div>
					<div className='flex justify-between py-2 border-b border-gray-50 dark:border-gray-800'>
						<span className='font-medium text-gray-500 dark:text-gray-400'>
							Username
						</span>
						<span className='text-gray-900 dark:text-gray-200'>
							{profileData.username}
						</span>
					</div>
					<div className='flex justify-between py-2 border-b border-gray-50 dark:border-gray-800'>
						<span className='font-medium text-gray-500 dark:text-gray-400'>
							Full Name
						</span>
						<span className='text-gray-900 dark:text-gray-200'>
							{profileData.full_name || "N/A"}
						</span>
					</div>
					<div className='flex justify-between py-2 border-b border-gray-50 dark:border-gray-800'>
						<span className='font-medium text-gray-500 dark:text-gray-400'>
							Email
						</span>
						<span className='text-gray-900 dark:text-gray-200'>
							{profileData.email}
						</span>
					</div>
					<div className='flex justify-between py-2 border-b border-gray-50 dark:border-gray-800'>
						<span className='font-medium text-gray-500 dark:text-gray-400'>
							Role
						</span>
						<span className='px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'>
							{profileData.isAdmin ? "Admin" : "User"}
						</span>
					</div>
					<div className='flex justify-between py-2 border-b border-gray-50 dark:border-gray-800'>
						<span className='font-medium text-gray-500 dark:text-gray-400'>
							Two-Factor Auth
						</span>
						<span
							className={`px-2 py-1 rounded text-xs font-semibold ${
								profileData.twoFactorEnabled
									? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
									: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
							}`}
						>
							{profileData.twoFactorEnabled ? "Enabled" : "Disabled"}
						</span>
					</div>
				</div>

				<div className='mt-8 flex justify-center'>
					<Button
						variant='outline'
						className='w-full'
						onClick={() => router.push("/admin")}
					>
						Back to Dashboard
					</Button>
				</div>
			</div>
		</div>
	);
}