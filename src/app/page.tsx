import { auth } from "@/lib/auth"
import { LoginButton } from "@/components/auth/login-button"
import { LogoutButton } from "@/components/auth/logout-button"
import { SwitchAccountButton } from "@/components/auth/switch-account-button"

export default async function Home() {
  const session = await auth()
  const userInfo = session as any

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {session ? (
        <div className="max-w-4xl mx-auto">
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">사용자 프로필</h1>
              <p className="mt-1 text-sm text-gray-600">
                로그인한 사용자의 상세 정보
              </p>
            </div>

            <div className="px-6 py-4">
              {/* 기본 정보 */}
              <section className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">기본 정보</h2>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {session.user?.name && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">이름</dt>
                      <dd className="mt-1 text-sm text-gray-900">{session.user.name}</dd>
                    </div>
                  )}
                  {session.user?.email && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">이메일</dt>
                      <dd className="mt-1 text-sm text-gray-900">{session.user.email}</dd>
                    </div>
                  )}
                  {userInfo.given_name && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">성</dt>
                      <dd className="mt-1 text-sm text-gray-900">{userInfo.given_name}</dd>
                    </div>
                  )}
                  {userInfo.family_name && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">이름</dt>
                      <dd className="mt-1 text-sm text-gray-900">{userInfo.family_name}</dd>
                    </div>
                  )}
                  {userInfo.phone_number && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">전화번호</dt>
                      <dd className="mt-1 text-sm text-gray-900">{userInfo.phone_number}</dd>
                    </div>
                  )}
                  {userInfo.email_verified !== undefined && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">이메일 인증</dt>
                      <dd className="mt-1">
                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          userInfo.email_verified ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {userInfo.email_verified ? '인증됨' : '미인증'}
                        </span>
                      </dd>
                    </div>
                  )}
                  {userInfo.phone_number_verified !== undefined && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">전화번호 인증</dt>
                      <dd className="mt-1">
                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          userInfo.phone_number_verified ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {userInfo.phone_number_verified ? '인증됨' : '미인증'}
                        </span>
                      </dd>
                    </div>
                  )}
                </dl>
              </section>

              {/* 직원/관리자 정보 */}
              {(userInfo.employee_id || userInfo.department) && (
                <section className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">직원 정보</h2>
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {userInfo.employee_id && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">사원번호</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.employee_id}</dd>
                      </div>
                    )}
                    {userInfo.department && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">부서</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.department}</dd>
                      </div>
                    )}
                    {userInfo.role && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">권한</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.role}</dd>
                      </div>
                    )}
                    {userInfo.branch && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">소속 지점</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.branch}</dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* 학생 정보 */}
              {userInfo.student_name && (
                <section className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">학생 정보</h2>
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">학생 이름</dt>
                      <dd className="mt-1 text-sm text-gray-900">{userInfo.student_name}</dd>
                    </div>
                    {userInfo.student_phone && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">학생 연락처</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.student_phone}</dd>
                      </div>
                    )}
                    {userInfo.grade && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">학년</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.grade}</dd>
                      </div>
                    )}
                    {userInfo.school && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">학교</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.school}</dd>
                      </div>
                    )}
                    {userInfo.address && (
                      <div className="sm:col-span-2">
                        <dt className="text-sm font-medium text-gray-500">주소</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.address}</dd>
                      </div>
                    )}
                    {userInfo.account_type && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">계정 타입</dt>
                        <dd className="mt-1">
                          <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                            userInfo.account_type === 'REGULAR' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {userInfo.account_type === 'REGULAR' ? '정회원' : '예비회원'}
                          </span>
                        </dd>
                      </div>
                    )}
                    {userInfo.active !== undefined && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">계정 상태</dt>
                        <dd className="mt-1">
                          <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                            userInfo.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {userInfo.active ? '활성' : '비활성'}
                          </span>
                        </dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* 학부모 정보 */}
              {(userInfo.parent_name || userInfo.parent_phone) && (
                <section className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">학부모 정보</h2>
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {userInfo.parent_name && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">학부모 성명</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.parent_name}</dd>
                      </div>
                    )}
                    {userInfo.parent_phone && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">학부모 연락처</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.parent_phone}</dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* 학습 정보 */}
              {(userInfo.subject || userInfo.monthly_classes) && (
                <section className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">학습 정보</h2>
                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {userInfo.subject && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">수강 과목</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {userInfo.subject === 'SCIENCE' ? '과학' : '사회'}
                        </dd>
                      </div>
                    )}
                    {userInfo.monthly_classes && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">월별 수업횟수</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.monthly_classes}회</dd>
                      </div>
                    )}
                    {userInfo.reading_score !== undefined && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">독해력 평가 점수</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.reading_score}점</dd>
                      </div>
                    )}
                    {userInfo.start_session && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">시작 회차</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.start_session}회차</dd>
                      </div>
                    )}
                    {userInfo.points !== undefined && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">포인트</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.points}점</dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* 추가 정보 */}
              {(userInfo.registration_date || userInfo.notes) && (
                <section className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">추가 정보</h2>
                  <dl className="grid grid-cols-1 gap-4">
                    {userInfo.registration_date && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">등록일</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {new Date(userInfo.registration_date).toLocaleDateString('ko-KR')}
                        </dd>
                      </div>
                    )}
                    {userInfo.notes && (
                      <div>
                        <dt className="text-sm font-medium text-gray-500">특이사항</dt>
                        <dd className="mt-1 text-sm text-gray-900">{userInfo.notes}</dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}

              {/* 세션 정보 (디버깅용) */}
              <details className="mt-8">
                <summary className="cursor-pointer text-sm font-medium text-gray-500 hover:text-gray-700">
                  전체 세션 데이터 보기 (개발용)
                </summary>
                <pre className="mt-4 p-4 bg-gray-100 rounded-lg text-xs overflow-auto">
                  {JSON.stringify(session, null, 2)}
                </pre>
              </details>
            </div>

            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                <SwitchAccountButton />
                <LogoutButton />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
          <h1 className="text-2xl font-bold text-center mb-8">OIDC Client</h1>
          <div className="text-center">
            <p className="text-gray-600 mb-4">로그인이 필요합니다</p>
            <LoginButton />
          </div>
        </div>
      )}
    </div>
  )
}
