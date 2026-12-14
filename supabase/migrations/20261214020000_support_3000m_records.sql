-- Add 3000m to time-based event lists; preserve function bodies, authorization and grants.
DO $$
DECLARE signature regprocedure; original text; changed text;
BEGIN
 FOREACH signature IN ARRAY ARRAY[
'public.get_club_performance_position(text,text,integer)'::regprocedure,
'public.get_monthly_growth_rankings(text,text,date,text,text)'::regprocedure,
'public.get_official_ranking_page(text,integer,text,text)'::regprocedure,
'public.get_performance_leaderboard(text,text,integer)'::regprocedure,
'public.get_performance_rankings(text,text,integer)'::regprocedure,
'public.get_yearly_growth_rankings(text,text,date,text,text)'::regprocedure
 ] LOOP
 original := pg_get_functiondef(signature);
 IF position('''3000m''' in original) = 0 THEN
 changed := replace(original,'''5000m''','''3000m'',''5000m''');
 IF changed = original THEN RAISE EXCEPTION 'Unknown event list in %',signature; END IF;
 EXECUTE changed;
 END IF;
 END LOOP;
END $$;

