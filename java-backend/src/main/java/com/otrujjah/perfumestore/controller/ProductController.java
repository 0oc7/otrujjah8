package com.otrujjah.perfumestore.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.otrujjah.perfumestore.model.Product;
import com.otrujjah.perfumestore.repository.ProductRepository;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/products")
public class ProductController {

  @Autowired
  ProductRepository productRepository;

  // Get all products
  @GetMapping
  public List<Product> getAllProducts() {
    return productRepository.findAll();
  }

  // Get product by ID
  @GetMapping("/{id}")
  public ResponseEntity<Product> getProductById(@PathVariable Long id) {
    Optional<Product> product = productRepository.findById(id);
    if (product.isPresent()) {
      return ResponseEntity.ok(product.get());
    } else {
      return ResponseEntity.notFound().build();
    }
  }

  // Search products by name
  @GetMapping("/search")
  public List<Product> searchProducts(@RequestParam String name) {
    return productRepository.findByNameContainingIgnoreCase(name);
  }

  // Create a new product (ADMIN only)
  @PostMapping
  @PreAuthorize("hasRole('ADMIN')")
  public Product createProduct(@RequestBody Product product) {
    return productRepository.save(product);
  }

  // Update a product (ADMIN only)
  @PutMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product productDetails) {
    Optional<Product> optionalProduct = productRepository.findById(id);
    
    if (optionalProduct.isPresent()) {
      Product product = optionalProduct.get();
      product.setName(productDetails.getName());
      product.setDescription(productDetails.getDescription());
      product.setPrice(productDetails.getPrice());
      product.setImage(productDetails.getImage());
      product.setTopNotes(productDetails.getTopNotes());
      product.setMiddleNotes(productDetails.getMiddleNotes());
      product.setBaseNotes(productDetails.getBaseNotes());
      product.setType(productDetails.getType());
      product.setCategories(productDetails.getCategories());
      product.setRating(productDetails.getRating());
      product.setReviews(productDetails.getReviews());
      
      Product updatedProduct = productRepository.save(product);
      return ResponseEntity.ok(updatedProduct);
    } else {
      return ResponseEntity.notFound().build();
    }
  }

  // Delete a product (ADMIN only)
  @DeleteMapping("/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
    Optional<Product> product = productRepository.findById(id);
    if (product.isPresent()) {
      productRepository.delete(product.get());
      return ResponseEntity.ok().build();
    } else {
      return ResponseEntity.notFound().build();
    }
  }
}