const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Ensure uploads directory exists in client/assets/images/products
const uploadDir = path.join(__dirname, '../../client/assets/images/products');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log('Created upload directory:', uploadDir);
}

// Handle base64 image upload
router.post('/', (req, res) => {
  try {
    const { image, fileName } = req.body;
    
    if (!image) {
      return res.status(400).json({ 
        success: false,
        error: 'No image data provided' 
      });
    }

    // Extract base64 data
    let base64Data = image;
    let fileExtension = 'png';
    
    // Check if it's a data URL
    if (image.includes('data:image')) {
      const matches = image.match(/data:image\/(\w+);base64,(.+)/);
      if (matches) {
        fileExtension = matches[1];
        base64Data = matches[2];
      } else {
        // Try to extract just the base64 part
        base64Data = image.split(',')[1] || image;
      }
    }

    // Generate unique filename
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(2, 8);
    const finalFileName = fileName 
      ? `${fileName.replace(/\.[^/.]+$/, '')}_${timestamp}.${fileExtension}`
      : `product_${timestamp}_${randomStr}.${fileExtension}`;
    
    const filePath = path.join(uploadDir, finalFileName);
    
    // Write file
    fs.writeFileSync(filePath, base64Data, 'base64');
    
    // Return the relative URL path
    const imageUrl = `assets/images/products/${finalFileName}`;
    
    console.log('Image uploaded successfully:', imageUrl);
    
    res.json({
      success: true,
      message: 'Image uploaded successfully',
      imageUrl: imageUrl,
      fileName: finalFileName
    });
    
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to upload image: ' + error.message 
    });
  }
});

// Handle URL-based image (just validate and return)
router.post('/url', (req, res) => {
  try {
    const { imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({ 
        success: false,
        error: 'No image URL provided' 
      });
    }

    // Basic URL validation
    if (!imageUrl.startsWith('http://') && !imageUrl.startsWith('https://') && !imageUrl.startsWith('assets/')) {
      return res.status(400).json({ 
        success: false,
        error: 'Invalid image URL' 
      });
    }

    res.json({
      success: true,
      message: 'Image URL validated',
      imageUrl: imageUrl
    });
    
  } catch (error) {
    console.error('URL validation error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to validate URL: ' + error.message 
    });
  }
});

module.exports = router;