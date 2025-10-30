package com.otrujjah.perfumestore.repository;

import com.otrujjah.perfumestore.model.Review;
import com.otrujjah.perfumestore.model.Product;
import com.otrujjah.perfumestore.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
  List<Review> findByProduct(Product product);
  List<Review> findByUser(User user);
  List<Review> findByProductOrderByCreatedAtDesc(Product product);
}