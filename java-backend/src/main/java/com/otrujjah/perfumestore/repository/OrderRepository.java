package com.otrujjah.perfumestore.repository;

import com.otrujjah.perfumestore.model.Order;
import com.otrujjah.perfumestore.model.User;
import com.otrujjah.perfumestore.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
  List<Order> findByUser(User user);
  List<Order> findByStatus(OrderStatus status);
  List<Order> findByUserAndStatus(User user, OrderStatus status);
}