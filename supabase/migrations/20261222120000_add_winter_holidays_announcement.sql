-- Winter holidays: the office closes over the year end, from a first day off to
-- a last day off picked by whoever sends it, e.g. 28 December 2026 to
-- 1 January 2027, back at work on Monday, 4 January 2027.
--
-- A general announcement rather than a public holiday. The break is a company
-- decision that moves with the weekdays each year, so there is no calendar row
-- to read and nothing for a reminder to count back from; the dates are chosen
-- by hand, the same as a team dinner. Using `{{end_date}}` is what makes the
-- page ask for both a "First day off" and a "Last day off", and the return day
-- is worked out from the last one with the weekend skipped.
--
-- `{{year}}` is deliberately left out: it follows the first day off, which is
-- still the old year, so "Happy New Year {{year}}" would greet the wrong one.

insert into public.announcement_templates (
  slug, title, emoji, category, body,
  fixed_month, fixed_day, default_duration_days, sort_order,
  is_seeded, reminder_enabled
)
values (
  'winter-holidays',
  'Winter Holidays',
  '❄️',
  'general',
  $body$Dear Team,

DevNodes will be closed for winter holidays from {{start_date}} to {{end_date}}. ❄️

Thank you for everything you put into this year. Take the time to rest, be with your families, and come back recharged for the year ahead.

Before you sign off, please wrap up or hand over anything time-sensitive to your lead, and set an out-of-office reply so clients know when to expect a response.

Office operations will resume on {{return_day}}, {{return_date}}, and all team members are expected to report back to work as scheduled.

Wishing you all a warm and restful break, and a happy new year in advance! ✨

DevNodes$body$,
  null, null, 5, 335,
  true, false
)
-- Leave an edited message alone: a slug that already exists is never touched.
on conflict (slug) do nothing;
