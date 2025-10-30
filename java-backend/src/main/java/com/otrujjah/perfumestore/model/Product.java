package com.otrujjah.perfumestore.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.math.BigDecimal;
import java.util.List;

@Entity
@Table(name = "products")
public class Product {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String name;

  @Column(columnDefinition = "TEXT")
  private String description;

  @Column(nullable = false, precision = 10, scale = 2)
  private BigDecimal price;

  private String image;

  @Column(name = "top_notes")
  private String topNotes;

  @Column(name = "middle_notes")
  private String middleNotes;

  @Column(name = "base_notes")
  private String baseNotes;

  @Enumerated(EnumType.STRING)
  private ProductType type;

  @Column(columnDefinition = "JSON")
  private String categories;

  @Column(precision = 3, scale = 2)
  private BigDecimal rating;

  private Integer reviews;

  @Column(name = "created_at")
  private LocalDateTime createdAt;

  @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
  private List<Review> productReviews;

  public Product() {
  }

  public Product(String name, String description, BigDecimal price, String image) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.image = image;
    this.type = ProductType.محايد;
    this.rating = BigDecimal.ZERO;
    this.reviews = 0;
    this.createdAt = LocalDateTime.now();
  }

  // Getters and Setters
  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public BigDecimal getPrice() {
    return price;
  }

  public void setPrice(BigDecimal price) {
    this.price = price;
  }

  public String getImage() {
    return image;
  }

  public void setImage(String image) {
    this.image = image;
  }

  public String getTopNotes() {
    return topNotes;
  }

  public void setTopNotes(String topNotes) {
    this.topNotes = topNotes;
  }

  public String getMiddleNotes() {
    return middleNotes;
  }

  public void setMiddleNotes(String middleNotes) {
    this.middleNotes = middleNotes;
  }

  public String getBaseNotes() {
    return baseNotes;
  }

  public void setBaseNotes(String baseNotes) {
    this.baseNotes = baseNotes;
  }

  public ProductType getType() {
    return type;
  }

  public void setType(ProductType type) {
    this.type = type;
  }

  public String getCategories() {
    return categories;
  }

  public void setCategories(String categories) {
    this.categories = categories;
  }

  public BigDecimal getRating() {
    return rating;
  }

  public void setRating(BigDecimal rating) {
    this.rating = rating;
  }

  public Integer getReviews() {
    return reviews;
  }

  public void setReviews(Integer reviews) {
    this.reviews = reviews;
  }

  public LocalDateTime getCreatedAt() {
    return createdAt;
  }

  public void setCreatedAt(LocalDateTime createdAt) {
    this.createdAt = createdAt;
  }

  public List<Review> getProductReviews() {
    return productReviews;
  }

  public void setProductReviews(List<Review> productReviews) {
    this.productReviews = productReviews;
  }
}