package com.primestream;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.*;
/** Seeds 200 movies, 100 series (6 episodes each) and a demo admin (admin@primestream.com / admin123). Demo data only. */
@Component class SeedData implements CommandLineRunner {
  static final String[] LANG={"Telugu","Hindi","Tamil","English"}, GENRE={"Action","Drama","Comedy","Thriller","Romance","Sci-Fi","Horror","Adventure"};
  static final String[] A={"Midnight","Golden","Silent","Broken","Last","Crimson","Hidden","Electric","Wild","Eternal"}, N={"Road","Empire","Promise","Harbor","Signal","Kingdom","Letters","Storm","Garden","Echo"};
  static final String[] VIDEO={"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4","https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4","https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"};
  private final MovieRepo movies; private final SeriesRepo series; private final EpisodeRepo eps; private final UserRepo users; private final PasswordEncoder enc;
  SeedData(MovieRepo m,SeriesRepo s,EpisodeRepo e,UserRepo u,PasswordEncoder p){movies=m;series=s;eps=e;users=u;enc=p;}
  public void run(String... args){
    if(users.findByEmail("admin@primestream.com").isEmpty()){ AppUser a=new AppUser(); a.setEmail("admin@primestream.com"); a.setName("Admin"); a.setPassword(enc.encode("admin123")); a.setRole("ADMIN"); users.save(a); }
    if(movies.count()>0) return; Random r=new Random(7);
    for(int i=1;i<=200;i++){ Movie m=new Movie(); m.setTitle(A[r.nextInt(10)]+" "+N[r.nextInt(10)]+" "+i); m.setGenre(GENRE[i%8]); m.setLanguage(LANG[i%4]); m.setCategory(i%5==0?"Original":"Regional");
      m.setDescription("A "+m.getGenre().toLowerCase()+" story in "+m.getLanguage()+" (demo entry #"+i+")."); m.setPoster("https://picsum.photos/seed/mp"+i+"/300/450"); m.setBanner("https://picsum.photos/seed/mb"+i+"/1280/500");
      m.setReleaseYear(2010+r.nextInt(16)); m.setRating(Math.round((5+r.nextDouble()*4.5)*10)/10.0); m.setDuration(90+r.nextInt(80)); m.setPopularity(r.nextInt(1000));
      m.setCastList("Actor "+(char)('A'+i%26)+", Actress "+(char)('A'+(i*3)%26)); m.setDirector("Director "+(char)('A'+i%20)); m.setTrailerUrl(VIDEO[0]); m.setVideoUrl(VIDEO[i%3]); movies.save(m); }
    for(int i=1;i<=100;i++){ Series s=new Series(); s.setTitle(A[r.nextInt(10)]+" "+N[r.nextInt(10)]+" S"+i); s.setGenre(GENRE[i%8]); s.setLanguage(LANG[i%4]); s.setCategory(i%4==0?"Original":"Regional"); s.setSeasons(2);
      s.setDescription("A "+s.getGenre().toLowerCase()+" series in "+s.getLanguage()+" (demo entry #"+i+")."); s.setPoster("https://picsum.photos/seed/sp"+i+"/300/450"); s.setBanner("https://picsum.photos/seed/sb"+i+"/1280/500");
      s.setReleaseYear(2012+r.nextInt(14)); s.setRating(Math.round((5+r.nextDouble()*4.5)*10)/10.0); s.setPopularity(r.nextInt(1000)); s.setCastList("Actor "+(char)('A'+i%26)+", Actress "+(char)('A'+(i*5)%26)); s=series.save(s);
      for(int se=1;se<=2;se++) for(int n=1;n<=3;n++){ Episode e=new Episode(); e.setSeriesId(s.getId()); e.setSeason(se); e.setNumber(n); e.setTitle("Episode "+n); e.setVideoUrl(VIDEO[(se+n)%3]); eps.save(e); } } } }
