import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session extends DefaultSession {
    accessToken?: string
    given_name?: string
    family_name?: string
    phone_number?: string
    email_verified?: boolean
    phone_number_verified?: boolean
    employee_id?: string
    department?: string
    role?: string
    branch?: string
    student_name?: string
    student_phone?: string
    grade?: string
    school?: string
    address?: string
    account_type?: string
    active?: boolean
    parent_name?: string
    parent_phone?: string
    subject?: string
    monthly_classes?: number
    reading_score?: number
    start_session?: number
    points?: number
    registration_date?: string
    notes?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string
    idToken?: string
  }
}