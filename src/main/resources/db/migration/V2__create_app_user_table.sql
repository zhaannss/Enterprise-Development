-- Accounts created by POST /api/v1/auth/register. People sign in with their email.
-- Only the BCrypt hash is stored, never the password. Emails are stored in lower case.
CREATE TABLE app_user (
  id             uuid PRIMARY KEY,
  email          text NOT NULL UNIQUE,
  password_hash  text NOT NULL,
  role           text NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT app_user_role_known
    CHECK (role IN ('JUNIOR', 'SENIOR')),
  CONSTRAINT app_user_email_lower_case
    CHECK (email = lower(email))
);
