-- Allow dedicated Notion-synced 'ultimate' (终极面试) category in public.interview_questions.
-- Idempotent so Deploy Agent Build can apply it safely on every release.

do $$
declare
  constraint_row record;
begin
  for constraint_row in
    select conname
    from pg_constraint
    where conrelid = 'public.interview_questions'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%category%'
  loop
    execute format(
      'alter table public.interview_questions drop constraint if exists %I',
      constraint_row.conname
    );
  end loop;
end
$$;

alter table public.interview_questions
  add constraint interview_questions_category_check
  check (category in ('principle', 'engineering', 'project', 'ultimate'));

comment on column public.interview_questions.category is
  'Interview question category: principle (原理类), engineering (工程类), project (项目深挖类), ultimate (终极面试).';
