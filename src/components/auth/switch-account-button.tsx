"use client"

export function SwitchAccountButton() {
  const handleSwitchAccount = () => {
    // OIDC 서버의 로그아웃 엔드포인트를 직접 호출하여 세션을 완전히 종료
    // 그 후 다시 로그인 페이지로 리다이렉트
    const oidcLogoutUrl = `http://localhost:9000/logout?post_logout_redirect_uri=${encodeURIComponent('http://localhost:3003/api/auth/signin')}`
    window.location.href = oidcLogoutUrl
  }

  return (
    <button
      onClick={handleSwitchAccount}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
    >
      다른 계정으로 로그인
    </button>
  )
}