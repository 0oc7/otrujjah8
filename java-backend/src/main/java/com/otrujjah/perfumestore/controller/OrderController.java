package com.otrujjah.perfumestore.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.otrujjah.perfumestore.model.Order;
import com.otrujjah.perfumestore.model.User;
import com.otrujjah.perfumestore.repository.OrderRepository;
import com.otrujjah.perfumestore.repository.UserRepository;
import com.otrujjah.perfumestore.security.services.UserDetailsImpl;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/orders")
public class OrderController {

  @Autowired
  OrderRepository orderRepository;

  @Autowired
  UserRepository userRepository;

  // Get all orders for authenticated user
  @GetMapping
  public List<Order> getUserOrders(Authentication authentication) {
    UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
    User user = userRepository.findById(userDetails.getId()).orElseThrow();
    return orderRepository.findByUser(user);
  }

  // Get order by ID for authenticated user
  @GetMapping("/{id}")
  public ResponseEntity<Order> getOrderById(@PathVariable Long id, Authentication authentication) {
    UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
    User user = userRepository.findById(userDetails.getId()).orElseThrow();
    
    Optional<Order> order = orderRepository.findById(id);
    if (order.isPresent() && order.get().getUser().getId().equals(user.getId())) {
      return ResponseEntity.ok(order.get());
    } else {
      return ResponseEntity.notFound().build();
    }
  }

  // Create a new order
  @PostMapping
  public Order createOrder(@RequestBody Order order, Authentication authentication) {
    UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
    User user = userRepository.findById(userDetails.getId()).orElseThrow();
    order.setUser(user);
    return orderRepository.save(order);
  }

  // Update an order (only status can be updated by user)
  @PutMapping("/{id}")
  public ResponseEntity<Order> updateOrder(@PathVariable Long id, @RequestBody Order orderDetails, Authentication authentication) {
    UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
    User user = userRepository.findById(userDetails.getId()).orElseThrow();
    
    Optional<Order> optionalOrder = orderRepository.findById(id);
    if (optionalOrder.isPresent() && optionalOrder.get().getUser().getId().equals(user.getId())) {
      Order order = optionalOrder.get();
      // Only allow updating status for users
      order.setStatus(orderDetails.getStatus());
      Order updatedOrder = orderRepository.save(order);
      return ResponseEntity.ok(updatedOrder);
    } else {
      return ResponseEntity.notFound().build();
    }
  }

  // Cancel an order (set status to CANCELLED)
  @PutMapping("/{id}/cancel")
  public ResponseEntity<Order> cancelOrder(@PathVariable Long id, Authentication authentication) {
    UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
    User user = userRepository.findById(userDetails.getId()).orElseThrow();
    
    Optional<Order> optionalOrder = orderRepository.findById(id);
    if (optionalOrder.isPresent() && optionalOrder.get().getUser().getId().equals(user.getId())) {
      Order order = optionalOrder.get();
      order.setStatus(com.otrujjah.perfumestore.model.OrderStatus.CANCELLED);
      Order updatedOrder = orderRepository.save(order);
      return ResponseEntity.ok(updatedOrder);
    } else {
      return ResponseEntity.notFound().build();
    }
  }

  // ADMIN: Get all orders
  @GetMapping("/admin/all")
  @PreAuthorize("hasRole('ADMIN')")
  public List<Order> getAllOrders() {
    return orderRepository.findAll();
  }

  // ADMIN: Get order by ID
  @GetMapping("/admin/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Order> getAnyOrderById(@PathVariable Long id) {
    Optional<Order> order = orderRepository.findById(id);
    if (order.isPresent()) {
      return ResponseEntity.ok(order.get());
    } else {
      return ResponseEntity.notFound().build();
    }
  }

  // ADMIN: Update any order
  @PutMapping("/admin/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<Order> updateAnyOrder(@PathVariable Long id, @RequestBody Order orderDetails) {
    Optional<Order> optionalOrder = orderRepository.findById(id);
    if (optionalOrder.isPresent()) {
      Order order = optionalOrder.get();
      order.setStatus(orderDetails.getStatus());
      order.setShippingAddress(orderDetails.getShippingAddress());
      order.setPaymentMethod(orderDetails.getPaymentMethod());
      Order updatedOrder = orderRepository.save(order);
      return ResponseEntity.ok(updatedOrder);
    } else {
      return ResponseEntity.notFound().build();
    }
  }

  // ADMIN: Delete an order
  @DeleteMapping("/admin/{id}")
  @PreAuthorize("hasRole('ADMIN')")
  public ResponseEntity<?> deleteOrder(@PathVariable Long id) {
    Optional<Order> order = orderRepository.findById(id);
    if (order.isPresent()) {
      orderRepository.delete(order.get());
      return ResponseEntity.ok().build();
    } else {
      return ResponseEntity.notFound().build();
    }
  }
}