package com.primestream;
import org.springframework.data.domain.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;

@RestController @RequestMapping("/api/auth") class AuthController {
  private final UserRepo users; private final PasswordEncoder enc; private final JwtUtil jwt;
  AuthController(UserRepo u,PasswordEncoder e,JwtUtil j){users=u;enc=e;jwt=j;}
  private Map<String,String> out(AppUser u){ return Map.of("token",jwt.make(u),"name",u.getName(),"email",u.getEmail(),"role",u.getRole()); }
  @PostMapping("/register") ResponseEntity<?> register(@RequestBody Map<String,String> b){
    if(b.getOrDefault("email","").isBlank()||b.getOrDefault("password","").length()<6) return ResponseEntity.badRequest().body(Map.of("error","Enter an email and a password of at least 6 characters"));
    if(users.findByEmail(b.get("email")).isPresent()) return ResponseEntity.badRequest().body(Map.of("error","Email already registered"));
    AppUser u=new AppUser(); u.setEmail(b.get("email")); u.setName(b.get("name")); u.setPassword(enc.encode(b.get("password"))); users.save(u); return ResponseEntity.ok(out(u)); }
  @PostMapping("/login") ResponseEntity<?> login(@RequestBody Map<String,String> b){
    return users.findByEmail(b.get("email")).filter(u->enc.matches(b.get("password"),u.getPassword())).<ResponseEntity<?>>map(u->ResponseEntity.ok(out(u)))
      .orElse(ResponseEntity.status(401).body(Map.of("error","Invalid email or password"))); } }

@RestController @RequestMapping("/api/users") class UserController {
  private final UserRepo users; UserController(UserRepo u){users=u;}
  @GetMapping("/profile") AppUser get(Authentication a){ AppUser u=users.findByEmail(a.getName()).orElseThrow(); u.setPassword(null); return u; }
  @PutMapping("/profile") AppUser put(Authentication a,@RequestBody Map<String,String> b){ AppUser u=users.findByEmail(a.getName()).orElseThrow();
    if(b.containsKey("name")) u.setName(b.get("name")); if(b.containsKey("language")) u.setLanguage(b.get("language")); users.save(u); u.setPassword(null); return u; } }

@RestController @RequestMapping("/api/movies") class MovieController {
  private final MovieRepo r; MovieController(MovieRepo r){this.r=r;}
  @GetMapping Page<Movie> list(@RequestParam(defaultValue="") String q,@RequestParam(defaultValue="") String language,@RequestParam(defaultValue="0") int minYear,
    @RequestParam(defaultValue="0") double minRating,@RequestParam(defaultValue="popularity") String sort,@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="20") int size){
    if(!Set.of("popularity","releaseYear","rating","id").contains(sort)) sort="popularity";
    return r.search(q,language,minYear,minRating,PageRequest.of(page,Math.min(size,100),Sort.by(Sort.Direction.DESC,sort))); }
  @GetMapping("/{id}") ResponseEntity<Movie> one(@PathVariable Long id){ return r.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build()); }
  @PostMapping Movie add(@RequestBody Movie m){ m.setId(null); return r.save(m); }
  @PutMapping("/{id}") Movie upd(@PathVariable Long id,@RequestBody Movie m){ m.setId(id); return r.save(m); }
  @DeleteMapping("/{id}") void del(@PathVariable Long id){ r.deleteById(id); } }

@RestController @RequestMapping("/api/series") class SeriesController {
  private final SeriesRepo r; private final EpisodeRepo eps; SeriesController(SeriesRepo r,EpisodeRepo e){this.r=r;eps=e;}
  @GetMapping Page<Series> list(@RequestParam(defaultValue="") String q,@RequestParam(defaultValue="") String language,@RequestParam(defaultValue="0") int minYear,
    @RequestParam(defaultValue="0") double minRating,@RequestParam(defaultValue="popularity") String sort,@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="20") int size){
    if(!Set.of("popularity","releaseYear","rating","id").contains(sort)) sort="popularity";
    return r.search(q,language,minYear,minRating,PageRequest.of(page,Math.min(size,100),Sort.by(Sort.Direction.DESC,sort))); }
  @GetMapping("/{id}") ResponseEntity<Series> one(@PathVariable Long id){ return r.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build()); }
  @GetMapping("/{id}/episodes") List<Episode> episodes(@PathVariable Long id){ return eps.findBySeriesIdOrderBySeasonAscNumberAsc(id); }
  @PostMapping Series add(@RequestBody Series s){ s.setId(null); return r.save(s); }
  @PutMapping("/{id}") Series upd(@PathVariable Long id,@RequestBody Series s){ s.setId(id); return r.save(s); }
  @DeleteMapping("/{id}") void del(@PathVariable Long id){ r.deleteById(id); }
  @PostMapping("/{id}/episodes") Episode addEp(@PathVariable Long id,@RequestBody Episode e){ e.setId(null); e.setSeriesId(id); return eps.save(e); } }

@RestController @RequestMapping("/api/watchlist") class WatchlistController {
  private final WatchlistRepo r; WatchlistController(WatchlistRepo r){this.r=r;}
  @GetMapping List<WatchlistItem> list(Authentication a){ return r.findByUserEmail(a.getName()); }
  @PostMapping ResponseEntity<?> add(Authentication a,@RequestBody WatchlistItem i){
    if(r.existsByUserEmailAndContentTypeAndContentId(a.getName(),i.getContentType(),i.getContentId())) return ResponseEntity.ok(Map.of("status","exists"));
    i.setId(null); i.setUserEmail(a.getName()); return ResponseEntity.ok(r.save(i)); }
  @DeleteMapping("/{id}") ResponseEntity<?> del(Authentication a,@PathVariable Long id){
    return r.findById(id).filter(i->i.getUserEmail().equals(a.getName())).map(i->{r.delete(i);return ResponseEntity.ok().build();}).orElse(ResponseEntity.notFound().build()); } }

@RestController @RequestMapping("/api/history") class HistoryController {
  private final HistoryRepo r; HistoryController(HistoryRepo r){this.r=r;}
  @GetMapping List<WatchHistory> list(Authentication a){ return r.findByUserEmailOrderByUpdatedAtDesc(a.getName()); }
  @PostMapping WatchHistory save(Authentication a,@RequestBody WatchHistory h){
    WatchHistory x=r.findByUserEmailAndContentTypeAndContentId(a.getName(),h.getContentType(),h.getContentId()).orElse(h);
    x.setUserEmail(a.getName()); x.setEpisodeId(h.getEpisodeId()); x.setPositionSec(h.getPositionSec()); x.setTitle(h.getTitle()); x.setPoster(h.getPoster()); x.setUpdatedAt(LocalDateTime.now()); return r.save(x); } }

/** Simulated payments only: no real card or UPI details are accepted or stored. */
@RestController @RequestMapping("/api/subscriptions") class SubscriptionController {
  private final SubRepo r; SubscriptionController(SubRepo r){this.r=r;}
  static final Map<String,Double> PLANS=Map.of("Basic",149.0,"Standard",499.0,"Premium",799.0);
  @GetMapping List<Subscription> mine(Authentication a){ return r.findByUserEmailOrderByCreatedAtDesc(a.getName()); }
  @PostMapping ResponseEntity<?> buy(Authentication a,@RequestBody Map<String,String> b){
    Double price=PLANS.get(b.get("plan")); if(price==null) return ResponseEntity.badRequest().body(Map.of("error","Unknown plan"));
    Subscription s=new Subscription(); s.setUserEmail(a.getName()); s.setPlan(b.get("plan")); s.setMethod(b.getOrDefault("method","DEMO")); s.setAmount(price); return ResponseEntity.ok(r.save(s)); } }

@RestController @RequestMapping("/api/admin") class AdminController {
  private final UserRepo users; private final MovieRepo movies; private final SeriesRepo series; private final SubRepo subs;
  AdminController(UserRepo u,MovieRepo m,SeriesRepo s,SubRepo b){users=u;movies=m;series=s;subs=b;}
  @GetMapping("/dashboard") Map<String,Object> dash(){ return Map.of("users",users.count(),"movies",movies.count(),"series",series.count(),"activeSubscriptions",subs.count(),
    "revenue",subs.findAll().stream().mapToDouble(Subscription::getAmount).sum(),"payments",subs.findAll()); }
  @GetMapping("/users") List<AppUser> users(){ List<AppUser> l=users.findAll(); l.forEach(u->u.setPassword(null)); return l; }
  @GetMapping("/movies") List<Movie> movies(){ return movies.findAll(); }
  @GetMapping("/series") List<Series> series(){ return series.findAll(); } }
