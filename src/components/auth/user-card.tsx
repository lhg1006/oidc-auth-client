import { Session } from "next-auth"

interface UserCardProps {
  session: Session
}

export function UserCard({ session }: UserCardProps) {
  // JWT 토큰에서 추가 정보 추출 (any 타입 사용)
  const customClaims = session as any

  return (
    <div className="bg-gray-50 rounded-md p-4">
      <h2 className="text-lg font-semibold mb-2">사용자 정보</h2>
      <div className="space-y-2 text-sm">
        <p>
          <span className="font-medium">이름:</span> {session.user?.name || "N/A"}
        </p>
        <p>
          <span className="font-medium">이메일:</span> {session.user?.email || "N/A"}
        </p>
        <p>
          <span className="font-medium">사원번호:</span> {customClaims.employee_id || "N/A"}
        </p>
        <p>
          <span className="font-medium">부서:</span> {customClaims.department || "N/A"}
        </p>
        <p>
          <span className="font-medium">전화번호:</span> {customClaims.phone_number || "N/A"}
        </p>
        <details className="mt-4">
          <summary className="cursor-pointer text-gray-600 hover:text-gray-800">
            세션 정보 보기
          </summary>
          <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-x-auto">
            {JSON.stringify(session, null, 2)}
          </pre>
        </details>
      </div>
    </div>
  )
}