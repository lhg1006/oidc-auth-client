"use client"

import { signIn } from "next-auth/react"

export function LoginButton() {
  return (
    <button
      onClick={() => signIn("oidc-server")}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
    >
      OIDC 로그인
    </button>
  )
}