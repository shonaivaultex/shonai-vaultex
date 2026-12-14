ALTER TABLE public.performance_records ADD COLUMN school_grade text CHECK (school_grade ~ '^(小[1-6]|中[1-3]|高[1-3]|大[1-4])$');
ALTER TABLE public.performance_records ADD COLUMN school_grade_source text;
COMMENT ON COLUMN public.performance_records.school_grade IS 'School grade at the time of this result, never current grade or inferred from birth date';
-- Authenticated active members only; retain each player's name visibility setting.
CREATE OR REPLACE FUNCTION public.get_compact_grade_ranking(p_category text,p_gender text,p_grade text DEFAULT NULL)
RETURNS TABLE(leaderboard_position integer,display_name text,best_value numeric,is_current_user boolean,total_count integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
WITH caller AS (
 SELECT user_id FROM public.players WHERE user_id=auth.uid() AND member_status='active' LIMIT 1
), candidates AS (
 SELECT r.user_id,r.date,r.category,r.school_grade,r.value::numeric value,r.wind_speed FROM public.performance_records r
 WHERE r.record_kind='athletics' AND r.category=p_category
 UNION ALL
 SELECT r.user_id,r.date,r.category,r.school_grade,d.value,d.wind_speed FROM public.performance_records r
 JOIN public.performance_record_details d ON d.performance_record_id=r.id
 WHERE r.record_kind='athletics' AND r.category=p_category AND d.status='valid'
), eligible AS (
 SELECT r.*,p.name,p.program_class,p.ranking_name_public
 FROM candidates r JOIN public.players p ON p.user_id=r.user_id CROSS JOIN caller
 WHERE p.member_status='active' AND p.gender=p_gender AND p_gender IN ('male','female')
 AND r.value>0 AND public.is_performance_wind_legal(r.category,r.wind_speed)
 AND (p_grade IS NULL OR r.school_grade=p_grade)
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
REVOKE ALL ON FUNCTION public.get_compact_grade_ranking(text,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.get_compact_grade_ranking(text,text,text) TO authenticated;
