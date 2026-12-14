-- Authenticated active members only; retain each player's name visibility setting.
CREATE OR REPLACE FUNCTION public.get_compact_competition_ranking(p_category text,p_gender text,p_age integer DEFAULT NULL)
RETURNS TABLE(leaderboard_position integer,display_name text,best_value numeric,is_current_user boolean,total_count integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
WITH caller AS (
 SELECT user_id FROM public.players WHERE user_id=auth.uid() AND member_status='active' LIMIT 1
), candidates AS (
 SELECT r.user_id,r.date,r.category,r.value::numeric value,r.wind_speed FROM public.performance_records r
 WHERE r.record_kind='athletics' AND r.category=p_category
 UNION ALL
 SELECT r.user_id,r.date,r.category,d.value,d.wind_speed FROM public.performance_records r
 JOIN public.performance_record_details d ON d.performance_record_id=r.id
 WHERE r.record_kind='athletics' AND r.category=p_category AND d.status='valid'
), eligible AS (
 SELECT r.*,p.name,p.program_class,p.ranking_name_public
 FROM candidates r JOIN public.players p ON p.user_id=r.user_id CROSS JOIN caller
 WHERE p.member_status='active' AND p.gender=p_gender AND p_gender IN ('male','female')
 AND r.value>0 AND public.is_performance_wind_legal(r.category,r.wind_speed)
 AND (p_age IS NULL OR (p_age BETWEEN 0 AND 110 AND p.birth_date IS NOT NULL AND r.date>=p.birth_date AND extract(year FROM age(r.date,p.birth_date))::integer=p_age))
), bests AS (
 SELECT user_id,name,program_class,ranking_name_public,
 CASE WHEN p_category IN ('60m','100m','200m','300m','400m','800m','1500m','3000m','5000m','80mH','100mH','110mH','110mJH','110mH（0.914m）','300mH','400mH') THEN min(value) ELSE max(value) END best
 FROM eligible GROUP BY user_id,name,program_class,ranking_name_public
), ranked AS (
 SELECT *,rank() OVER(ORDER BY CASE WHEN p_category IN ('60m','100m','200m','300m','400m','800m','1500m','3000m','5000m','80mH','100mH','110mH','110mJH','110mH（0.914m）','300mH','400mH') THEN -best ELSE best END DESC)::integer place,
 count(*) OVER()::integer total FROM bests
)
SELECT place,CASE WHEN ranking_name_public OR user_id=auth.uid() THEN name ELSE coalesce(program_class,'VAULTEX')||'会員' END,
 best,user_id=auth.uid(),total FROM ranked ORDER BY place,user_id LIMIT 5;
$$;
REVOKE ALL ON FUNCTION public.get_compact_competition_ranking(text,text,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.get_compact_competition_ranking(text,text,integer) TO authenticated;
