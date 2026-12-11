-- Extend existing ranking lists without changing their authorization or grants.
CREATE OR REPLACE FUNCTION public.is_performance_wind_legal(p_category text,p_wind_speed numeric)
RETURNS boolean LANGUAGE sql IMMUTABLE PARALLEL SAFE SET search_path=public AS $$
 SELECT p_category NOT IN ('60m','100m','200m','100mH','110mH','110mJH','走幅跳','三段跳')
 OR p_wind_speed IS NULL OR p_wind_speed <= 2.0;
$$;
DO $$
DECLARE signature regprocedure; original text; changed text;
BEGIN
 FOREACH signature IN ARRAY ARRAY[
 'public.get_performance_rankings(text,text,integer)'::regprocedure,
 'public.get_performance_leaderboard(text,text,integer)'::regprocedure,
 'public.get_official_ranking_page(text,integer,text,text)'::regprocedure,
 'public.get_monthly_growth_rankings(text,text,date,text,text)'::regprocedure
 ] LOOP
 original := pg_get_functiondef(signature);
 changed := replace(original,'''300m走'',''100m''','''300m走'',''60m'',''300m'',''110mJH'',''100m''');
 IF changed = original AND position('''60m''' in original)=0 THEN RAISE EXCEPTION 'Unknown event list in %',signature; END IF;
 IF position('r.value is not null' in changed)=0 THEN
 changed := replace(changed,'public.is_performance_wind_legal(r.category, r.wind_speed)','public.is_performance_wind_legal(r.category, r.wind_speed) and r.value is not null');
 END IF;
 EXECUTE changed;
 END LOOP;
END $$;
