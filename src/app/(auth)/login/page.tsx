"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { isAxiosError } from "axios";
import { login } from "@/api/auth/login";
import { useAuthStore } from "@/stores/auth.store";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});
type FormValues = z.infer<typeof schema>;

// Adjust to your real role values and routes.
const HOME_BY_ROLE: Record<string, string> = {
  CUSTOMER: "/pickup",
  ADMIN: "/admin",
};

export default function AuthLoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      setAuth(user);
      router.replace(HOME_BY_ROLE[user.role] ?? "/");
    },
    onError: (err) => {
      toast.error(isAxiosError(err) ? err.response?.data?.message ?? "Login failed" : "Login failed");
    },
  });

  return (
    <form onSubmit={handleSubmit((v) => mutate(v))} className="mx-auto mt-24 flex max-w-sm flex-col gap-3">
      <input {...register("email")} placeholder="Email" className="input input-bordered" />
      {errors.email && <p className="text-sm text-error">{errors.email.message}</p>}

      <input {...register("password")} type="password" placeholder="Password" className="input input-bordered" />
      {errors.password && <p className="text-sm text-error">{errors.password.message}</p>}

      <button disabled={isPending} className="btn btn-primary">
        {isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}