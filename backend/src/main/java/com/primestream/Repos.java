package com.primestream;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;
interface UserRepo extends JpaRepository<AppUser,Long>{ Optional<AppUser> findByEmail(String e); }
interface MovieRepo extends JpaRepository<Movie,Long>{
  @Query("select m from Movie m where (lower(m.title) like lower(concat('%',:q,'%')) or lower(m.castList) like lower(concat('%',:q,'%')) or lower(m.genre) like lower(concat('%',:q,'%'))) and (:lang='' or m.language=:lang) and m.releaseYear>=:year and m.rating>=:rating")
  Page<Movie> search(@Param("q") String q,@Param("lang") String lang,@Param("year") int year,@Param("rating") double rating,Pageable p); }
interface SeriesRepo extends JpaRepository<Series,Long>{
  @Query("select s from Series s where (lower(s.title) like lower(concat('%',:q,'%')) or lower(s.castList) like lower(concat('%',:q,'%')) or lower(s.genre) like lower(concat('%',:q,'%'))) and (:lang='' or s.language=:lang) and s.releaseYear>=:year and s.rating>=:rating")
  Page<Series> search(@Param("q") String q,@Param("lang") String lang,@Param("year") int year,@Param("rating") double rating,Pageable p); }
interface EpisodeRepo extends JpaRepository<Episode,Long>{ List<Episode> findBySeriesIdOrderBySeasonAscNumberAsc(Long id); }
interface WatchlistRepo extends JpaRepository<WatchlistItem,Long>{ List<WatchlistItem> findByUserEmail(String e); boolean existsByUserEmailAndContentTypeAndContentId(String e,String t,Long id); }
interface HistoryRepo extends JpaRepository<WatchHistory,Long>{ List<WatchHistory> findByUserEmailOrderByUpdatedAtDesc(String e); Optional<WatchHistory> findByUserEmailAndContentTypeAndContentId(String e,String t,Long id); }
interface SubRepo extends JpaRepository<Subscription,Long>{ List<Subscription> findByUserEmailOrderByCreatedAtDesc(String e); }
