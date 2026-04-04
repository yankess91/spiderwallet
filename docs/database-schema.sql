CREATE TABLE users (
  id uuid PRIMARY KEY,
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  email_confirmed boolean NOT NULL DEFAULT false,
  email_confirmation_token text NOT NULL,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);

CREATE TABLE refresh_tokens (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id),
  token_hash text NOT NULL,
  expires_at timestamptz NOT NULL,
  revoked boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);

CREATE TABLE incomes (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id),
  income_type smallint NOT NULL,
  schedule_type smallint NOT NULL,
  amount_ciphertext bytea NOT NULL,
  amount_blind_index text NOT NULL,
  description_ciphertext bytea NOT NULL,
  date date NOT NULL,
  category text NOT NULL,
  tags text NOT NULL,
  tax_rate numeric(5,2),
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);

CREATE TABLE expenses (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id),
  expense_type smallint NOT NULL,
  schedule_type smallint NOT NULL,
  amount_ciphertext bytea NOT NULL,
  amount_blind_index text NOT NULL,
  description_ciphertext bytea NOT NULL,
  date date NOT NULL,
  category text NOT NULL,
  tags text NOT NULL,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);
