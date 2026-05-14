'use client'
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import * as React from "react";
import { useRouter } from "next/navigation"
import axiosInstance from "@/utils/axios/axios";
import { Eye, EyeOff } from "lucide-react";

export function LoginForm({ className, ...props }) {
	const router = useRouter();
	const [formData, setFormData] = React.useState({
		email: "",
		password: "",
	});
	const [loading, setLoading] = React.useState(false);
	const [error, setError] = React.useState("");
	const [showPassword, setShowPassword] = React.useState(false);

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.id]: e.target.value,
		});
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		try {
			const res = await axiosInstance.post("/auth/login", {
				email: formData.email,
				password: formData.password,
			});

			if (res.data.success) {
				console.log("Login successful, redirecting to /admin...");
				// Use window.location.href for a full page reload to ensure middleware runs
				router.push('/admin')
			}
		} catch (error) {
			setError(
				error.response?.data?.message || "Login failed. Please try again."
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className={cn("flex flex-col gap-6", className)} {...props}>
			<div className='flex flex-col items-center gap-2 text-center'>
				<h1 className='text-2xl font-bold'>Login to your account</h1>
				<p className='text-muted-foreground text-sm text-balance'>
					Enter your email below to login to your account
				</p>
			</div>
			{error && (
				<div className='bg-red-50 text-red-600 text-sm p-3 rounded'>
					{error}
				</div>
			)}
			<div className='grid gap-6'>
				<div className='grid gap-3'>
					<Label htmlFor='email'>Email</Label>
					<Input
						id='email'
						type='email'
						placeholder='m@example.com'
						required
						value={formData.email}
						onChange={handleChange}
					/>
				</div>
				<div className='grid gap-3'>
					<div className='flex items-center'>
						<Label htmlFor='password'>Password</Label>
						<a
							href='/auth/reset-email'
							className='ml-auto text-sm underline-offset-4 hover:underline'
						>
							Forgot your password?
						</a>
					</div>
					<div className='relative'>
						<Input
							id='password'
							type={showPassword ? 'text' : 'password'}
							required
							value={formData.password}
							onChange={handleChange}
							className='pr-10'
						/>
						<button
							type='button'
							onClick={() => setShowPassword(!showPassword)}
							className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors'
							aria-label={showPassword ? 'Hide password' : 'Show password'}
						>
							{showPassword ? (
								<EyeOff className='h-4 w-4' />
							) : (
								<Eye className='h-4 w-4' />
							)}
						</button>
					</div>
				</div>
				<Button type='submit' className='w-full' disabled={loading}>
					{loading ? "Logging in..." : "Login"}
				</Button>
				<div className='after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t'>
					<span className='bg-background text-muted-foreground relative z-10 px-2'>
						Or
					</span>
				</div>
			</div>
			<div className='text-center text-sm'>
				Don&apos;t have an account?{" "}
				<a href='/auth/register' className='underline underline-offset-4'>
					Sign up
				</a>
			</div>
		</form>
	);
}
