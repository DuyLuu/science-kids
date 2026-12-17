-- Declared state (SK-183). Merge tickets: one guest asks for a ticket before the parent signs in; the signed-in
-- account then redeems it with merge_guest to take over (or drop) the guest's profiles.

-- token_hash = sha256 of the ticket text the app holds (the token itself is never stored).
-- guest_id has no foreign key on purpose: the guest user is deleted when the merge is done, and the ticket
-- must stay so that a retry after a lost response gets the stored result (idempotent).
-- used_by cascades: deleting the account that redeemed the ticket deletes the ticket too.
-- Only service_role and the SECURITY DEFINER RPCs touch it: RLS on, no policy, no grant to anon or authenticated.
CREATE TABLE public.guest_merge_tickets (
  token_hash bytea PRIMARY KEY CONSTRAINT guest_merge_tickets_token_hash_check CHECK (octet_length(token_hash) = 32),
  guest_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  used_by uuid REFERENCES auth.users (id) ON DELETE CASCADE,
  used_mode text CONSTRAINT guest_merge_tickets_used_mode_check CHECK (used_mode IN ('new', 'into', 'discard')),
  used_target uuid,
  result jsonb
);

CREATE INDEX guest_merge_tickets_guest_id_idx ON public.guest_merge_tickets (guest_id);
CREATE INDEX guest_merge_tickets_used_by_idx ON public.guest_merge_tickets (used_by);

COMMENT ON TABLE public.guest_merge_tickets IS
  'Merge tickets of guest users (SK-183). Written only by create_merge_ticket / merge_guest / delete_my_account.';

ALTER TABLE public.guest_merge_tickets ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.guest_merge_tickets FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.guest_merge_tickets TO service_role;
