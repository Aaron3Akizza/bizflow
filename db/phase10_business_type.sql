-- =============================================================================
-- BizRise Phase 10: Business Type & Feature Configuration
-- =============================================================================
-- Adds business_type to the businesses table so the system can adapt
-- terminology and available modules per business type.
-- Safe to run multiple times (idempotent).
-- Run AFTER phases 1–9.

-- 1. Add business_type column (default 'retail' preserves existing businesses)
alter table public.businesses
  add column if not exists business_type text not null default 'retail';

-- 2. Add a free-form config column for future per-business feature overrides
alter table public.businesses
  add column if not exists business_config jsonb not null default '{}'::jsonb;

-- 3. Create a type enum comment for documentation (not enforced — keeps it flexible)
comment on column public.businesses.business_type is
  'One of: phone_shop, boutique, salon, hardware, restaurant, pharmacy, retail, wholesale, service, other';

comment on column public.businesses.business_config is
  'Optional per-business feature overrides, e.g. {"hasInventory": false}';

-- 4. Expose business_type in the RPC used to create businesses
-- (The existing create_business_for_current_user RPC doesn''t include it yet — add optional param)
create or replace function public.create_business_for_current_user(
  business_name     text,
  business_phone    text    default null,
  business_email    text    default null,
  business_location text    default null,
  business_currency text    default 'UGX',
  business_type     text    default 'retail'
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id   uuid := auth.uid();
  v_biz_id    uuid;
  v_existing  uuid;
begin
  if v_user_id is null then
    raise exception 'Not authenticated';
  end if;

  -- Check if user already owns a business
  select id into v_existing
    from public.businesses
   where owner_id = v_user_id
   limit 1;

  if v_existing is not null then
    return v_existing;
  end if;

  -- Create the business
  insert into public.businesses (
    name, phone, email, location, currency, owner_id, business_type
  ) values (
    business_name, business_phone, business_email,
    business_location, business_currency, v_user_id,
    coalesce(create_business_for_current_user.business_type, 'retail')
  )
  returning id into v_biz_id;

  -- Add owner as a member
  insert into public.business_members (business_id, user_id, role, is_active)
  values (v_biz_id, v_user_id, 'owner', true)
  on conflict (business_id, user_id) do nothing;

  return v_biz_id;
end;
$$;

grant execute on function public.create_business_for_current_user(text,text,text,text,text,text) to authenticated;
