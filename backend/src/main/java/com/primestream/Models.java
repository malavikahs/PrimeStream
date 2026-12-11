package com.primestream;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
@Entity @Data class AppUser { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id; @Column(unique=true) String email; String name, password, role="USER", language="English"; }
@Entity @Data class Movie { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id; String title; @Column(length=1000) String description;
  String poster, banner, genre, language, castList, director, trailerUrl, videoUrl, category; int releaseYear, duration, popularity; double rating; }
@Entity @Data class Series { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id; String title; @Column(length=1000) String description;
  String poster, banner, genre, language, castList, category; int releaseYear, seasons, popularity; double rating; }
@Entity @Data class Episode { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id; Long seriesId; int season, number; String title, videoUrl; }
@Entity @Data class WatchlistItem { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id; String userEmail, contentType, title, poster; Long contentId; }
@Entity @Data class WatchHistory { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id; String userEmail, contentType, title, poster; Long contentId, episodeId; int positionSec; LocalDateTime updatedAt; }
@Entity @Data class Subscription { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id; String userEmail, plan, method, status="ACTIVE"; double amount; LocalDateTime createdAt=LocalDateTime.now(); }
