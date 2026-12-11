package com.primestream;
import io.jsonwebtoken.*; import io.jsonwebtoken.security.Keys;
import jakarta.servlet.*; import jakarta.servlet.http.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.stereotype.Component;
import org.springframework.web.cors.*;
import org.springframework.web.filter.OncePerRequestFilter;
import javax.crypto.SecretKey; import java.io.IOException; import java.util.*;
@Component class JwtUtil { private final SecretKey key;
  JwtUtil(@Value("${app.jwt.secret}") String s){ key=Keys.hmacShaKeyFor(s.getBytes()); }
  String make(AppUser u){ return Jwts.builder().subject(u.getEmail()).claim("role",u.getRole()).issuedAt(new Date()).expiration(new Date(System.currentTimeMillis()+86400000)).signWith(key).compact(); }
  Claims parse(String t){ return Jwts.parser().verifyWith(key).build().parseSignedClaims(t).getPayload(); } }
@Component class JwtFilter extends OncePerRequestFilter { private final JwtUtil jwt; JwtFilter(JwtUtil j){jwt=j;}
  protected void doFilterInternal(HttpServletRequest r,HttpServletResponse s,FilterChain c) throws ServletException,IOException{
    String h=r.getHeader("Authorization");
    if(h!=null&&h.startsWith("Bearer ")) try{ Claims cl=jwt.parse(h.substring(7));
      SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(cl.getSubject(),null,List.of(new SimpleGrantedAuthority("ROLE_"+cl.get("role")))));}catch(JwtException e){}
    c.doFilter(r,s); } }
@Configuration @EnableWebSecurity class SecurityConfig {
  @Bean PasswordEncoder enc(){ return new BCryptPasswordEncoder(); }
  @Bean SecurityFilterChain chain(HttpSecurity h,JwtFilter f) throws Exception {
    return h.csrf(c->c.disable()).cors(c->c.configurationSource(cors()))
      .sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .authorizeHttpRequests(a->a.requestMatchers("/api/auth/**").permitAll()
        .requestMatchers(HttpMethod.GET,"/api/movies/**","/api/series/**").permitAll()
        .requestMatchers("/api/admin/**").hasRole("ADMIN")
        .requestMatchers("/api/movies/**","/api/series/**").hasRole("ADMIN").anyRequest().authenticated())
      .addFilterBefore(f,UsernamePasswordAuthenticationFilter.class).build(); }
  CorsConfigurationSource cors(){ CorsConfiguration c=new CorsConfiguration(); c.setAllowedOrigins(List.of("http://localhost:5173")); c.setAllowedMethods(List.of("*")); c.setAllowedHeaders(List.of("*"));
    UrlBasedCorsConfigurationSource s=new UrlBasedCorsConfigurationSource(); s.registerCorsConfiguration("/**",c); return s; } }
