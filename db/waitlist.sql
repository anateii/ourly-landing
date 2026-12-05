-- The waitlist for Ourly's beta. Run once against the Neon database that
-- DATABASE_URL points to (Neon console -> SQL Editor, or psql "$DATABASE_URL" -f db/waitlist.sql).
-- Safe to run again.
--
-- id is sign-up order: beta invitations go out in this order (see the
-- founding-offer copy in src/helpers/offer.ts). One row per email; one partner
-- usually joins for the couple, but both partners joining gives two rows.

CREATE TABLE IF NOT EXISTS waitlist (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email       text        NOT NULL UNIQUE,   -- stored trimmed and lower-case
  form        text        NOT NULL DEFAULT 'unknown', -- 'hero' | 'final': which form they used
  utm_source  text,                          -- e.g. 'instagram' from ?utm_source=
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Who to invite first:
--   SELECT id, email, created_at FROM waitlist ORDER BY id;
