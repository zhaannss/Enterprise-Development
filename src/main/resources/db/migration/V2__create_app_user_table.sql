-- Accounts created by POST /api/v1/auth/register. Every account has a username AND an email;
-- people can sign in with either. Only the BCrypt hash is stored, never the password.
CREATE TABLE app_user (
  id             uuid PRIMARY KEY,
  username       text NOT NULL UNIQUE,
  email          text NOT NULL UNIQUE,
  password_hash  text NOT NULL,
  role           text NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT app_user_role_known
    CHECK (role IN ('JUNIOR', 'SENIOR')),
  CONSTRAINT app_user_email_lower_case
    CHECK (email = lower(email)),
  CONSTRAINT app_user_username_has_no_at
    CHECK (position('@' in username) = 0)
);
