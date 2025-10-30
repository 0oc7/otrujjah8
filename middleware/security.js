const logger = require('../utils/logger');

// Rate limiting middleware
const rateLimit = (maxRequests = 100, windowMs = 15 * 60 * 1000) => {
  const requests = new Map();
  
  return (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const windowStart = now - windowMs;
    
    // Clean old requests
    for (const [key, timestamps] of requests.entries()) {
      const valid = timestamps.filter(timestamp => timestamp > windowStart);
      if (valid.length === 0) {
        requests.delete(key);
      } else {
        requests.set(key, valid);
      }
    }
    
    // Check current request
    const timestamps = requests.get(ip) || [];
    timestamps.push(now);
    requests.set(ip, timestamps);
    
    if (timestamps.length > maxRequests) {
      logger.security('Rate limit exceeded', { ip, path: req.path, method: req.method });
      return res.status(429).json({
        success: false,
        error: 'Too many requests, please try again later.'
      });
    }
    
    next();
  };
};

// Input validation middleware
const validateInput = (req, res, next) => {
  // Check for potentially malicious input
  const maliciousPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,
    /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi,
    /<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi,
    /<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi
  ];
  
  const checkObject = (obj) => {
    if (typeof obj === 'string') {
      for (const pattern of maliciousPatterns) {
        if (pattern.test(obj)) {
          return true;
        }
      }
    } else if (typeof obj === 'object' && obj !== null) {
      for (const key in obj) {
        if (checkObject(obj[key])) {
          return true;
        }
      }
    }
    return false;
  };
  
  // Check query parameters
  if (checkObject(req.query)) {
    logger.security('Malicious input detected in query', { 
      ip: req.ip, 
      path: req.path, 
      query: req.query 
    });
    return res.status(400).json({
      success: false,
      error: 'Invalid input detected'
    });
  }
  
  // Check body parameters
  if (checkObject(req.body)) {
    logger.security('Malicious input detected in body', { 
      ip: req.ip, 
      path: req.path, 
      body: req.body 
    });
    return res.status(400).json({
      success: false,
      error: 'Invalid input detected'
      });
  }
  
  next();
};

// XSS prevention middleware
const preventXSS = (req, res, next) => {
  // Sanitize input
  const sanitize = (str) => {
    if (typeof str !== 'string') return str;
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;');
  };
  
  // Sanitize query parameters
  for (const key in req.query) {
    if (typeof req.query[key] === 'string') {
      req.query[key] = sanitize(req.query[key]);
    }
  }
  
  // Sanitize body parameters
  for (const key in req.body) {
    if (typeof req.body[key] === 'string') {
      req.body[key] = sanitize(req.body[key]);
    }
  }
  
  next();
};

// Hide server information
const hideServerInfo = (req, res, next) => {
  res.setHeader('X-Powered-By', 'Otrujjah Perfume Store');
  next();
};

module.exports = {
  rateLimit,
  validateInput,
  preventXSS,
  hideServerInfo
};