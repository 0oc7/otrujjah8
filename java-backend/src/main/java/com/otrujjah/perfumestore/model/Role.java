package com.otrujjah.perfumestore.model;

import java.util.Arrays;
import java.util.List;

public enum Role {
  CLIENT("CLIENT"),
  ADMIN("ADMIN");

  private final String role;

  Role(String role) {
    this.role = role;
  }

  public List<String> getAuthorities() {
    return Arrays.asList("ROLE_" + this.role);
  }
}