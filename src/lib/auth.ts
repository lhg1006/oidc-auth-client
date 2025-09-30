import NextAuth from "next-auth"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    {
      id: "oidc-server",
      name: "OIDC Server",
      type: "oidc",
      issuer: process.env.AUTH_OIDC_SERVER_ISSUER!,
      clientId: process.env.AUTH_OIDC_SERVER_ID!,
      clientSecret: process.env.AUTH_OIDC_SERVER_SECRET!,
      authorization: {
        params: {
          scope: "openid profile"
        }
      }
    }
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.accessToken = account.access_token
        token.idToken = account.id_token
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string

      // ID 토큰에서 커스텀 클레임 추출
      if (token.idToken) {
        try {
          const base64Url = (token.idToken as string).split('.')[1]
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
          const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
          }).join(''))

          const decodedToken = JSON.parse(jsonPayload)

          // 커스텀 클레임을 세션에 추가
          // 기본 OIDC 클레임
          session.given_name = decodedToken.given_name
          session.family_name = decodedToken.family_name
          session.phone_number = decodedToken.phone_number
          session.email_verified = decodedToken.email_verified
          session.phone_number_verified = decodedToken.phone_number_verified

          // 직원 정보
          session.employee_id = decodedToken.employee_id
          session.department = decodedToken.department
          session.role = decodedToken.role
          session.branch = decodedToken.branch

          // 학생 정보
          session.student_name = decodedToken.student_name
          session.student_phone = decodedToken.student_phone
          session.grade = decodedToken.grade
          session.school = decodedToken.school
          session.address = decodedToken.address
          session.account_type = decodedToken.account_type
          session.active = decodedToken.active

          // 학부모 정보
          session.parent_name = decodedToken.parent_name
          session.parent_phone = decodedToken.parent_phone

          // 학습 정보
          session.subject = decodedToken.subject
          session.monthly_classes = decodedToken.monthly_classes
          session.reading_score = decodedToken.reading_score
          session.start_session = decodedToken.start_session
          session.points = decodedToken.points

          // 추가 정보
          session.registration_date = decodedToken.registration_date
          session.notes = decodedToken.notes
        } catch (error) {
          console.error('Error decoding ID token:', error)
        }
      }

      return session
    }
  }
})