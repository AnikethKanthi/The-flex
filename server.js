import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Store reviews in memory for demo purposes
let reviewsData = [];

// Load initial data
const loadReviews = async () => {
  try {
    const data = await fs.readFile('./public/api/reviews/hostaway.json', 'utf8');
    reviewsData = JSON.parse(data);
    console.log(`Loaded ${reviewsData.length} reviews from file`);
  } catch (error) {
    console.error('Error loading reviews:', error);
    // Fallback data if file doesn't exist
    reviewsData = [
      {
        id: 7453,
        type: "guest-to-host",
        status: "published",
        rating: 9.5,
        publicReview: "Amazing stay! The property was exactly as described and the location was perfect.",
        reviewCategory: [
          { category: "cleanliness", rating: 10 },
          { category: "communication", rating: 10 },
          { category: "respect_house_rules", rating: 10 },
          { category: "location", rating: 9 },
          { category: "value", rating: 9 }
        ],
        submittedAt: "2024-01-15 14:30:22",
        guestName: "Sarah Johnson",
        listingName: "2B N1 A - 29 Shoreditch Heights",
        channel: "Airbnb",
        approved: true,
        displayOnWebsite: true
      }
    ];
  }
};

// API Routes

// GET /api/reviews/hostaway - Fetch and normalize reviews
app.get('/api/reviews/hostaway', async (req, res) => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return normalized reviews data
    const normalizedReviews = reviewsData.map(review => ({
      ...review,
      // Ensure all required fields are present
      id: review.id,
      type: review.type || 'guest-to-host',
      status: review.status || 'published',
      rating: review.rating,
      publicReview: review.publicReview || '',
      reviewCategory: review.reviewCategory || [],
      submittedAt: review.submittedAt,
      guestName: review.guestName || 'Anonymous',
      listingName: review.listingName || 'Unknown Property',
      channel: review.channel || 'Direct',
      approved: review.approved !== undefined ? review.approved : false,
      displayOnWebsite: review.displayOnWebsite !== undefined ? review.displayOnWebsite : false
    }));

    res.json(normalizedReviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// PATCH /api/reviews/:id/approval - Update review approval status
app.patch('/api/reviews/:id/approval', async (req, res) => {
  try {
    const reviewId = parseInt(req.params.id);
    const { approved, displayOnWebsite } = req.body;

    const reviewIndex = reviewsData.findIndex(r => r.id === reviewId);
    
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }

    // Update review approval status
    reviewsData[reviewIndex] = {
      ...reviewsData[reviewIndex],
      approved,
      displayOnWebsite: approved ? displayOnWebsite : false
    };

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating review approval:', error);
    res.status(500).json({ error: 'Failed to update review approval' });
  }
});

// GET /api/analytics/properties - Get property performance data
app.get('/api/analytics/properties', async (req, res) => {
  try {
    const propertyStats = {};
    
    reviewsData.forEach(review => {
      const listingName = review.listingName;
      
      if (!propertyStats[listingName]) {
        propertyStats[listingName] = {
          listingName,
          reviews: [],
          totalRating: 0,
          categoryRatings: {}
        };
      }
      
      propertyStats[listingName].reviews.push(review);
      
      // Calculate ratings
      const reviewRating = review.reviewCategory.length > 0
        ? review.reviewCategory.reduce((sum, cat) => sum + cat.rating, 0) / review.reviewCategory.length
        : review.rating || 0;
        
      propertyStats[listingName].totalRating += reviewRating;
      
      // Category ratings
      review.reviewCategory.forEach(cat => {
        if (!propertyStats[listingName].categoryRatings[cat.category]) {
          propertyStats[listingName].categoryRatings[cat.category] = [];
        }
        propertyStats[listingName].categoryRatings[cat.category].push(cat.rating);
      });
    });

    // Calculate averages and format response
    const propertyPerformance = Object.values(propertyStats).map(stat => ({
      listingName: stat.listingName,
      averageRating: stat.reviews.length > 0 ? stat.totalRating / stat.reviews.length : 0,
      totalReviews: stat.reviews.length,
      categoryRatings: Object.keys(stat.categoryRatings).reduce((acc, category) => {
        acc[category] = stat.categoryRatings[category].reduce((sum, rating) => sum + rating, 0) / stat.categoryRatings[category].length;
        return acc;
      }, {}),
      trendData: stat.reviews.map(review => ({
        date: review.submittedAt.split(' ')[0],
        rating: review.reviewCategory.length > 0
          ? review.reviewCategory.reduce((sum, cat) => sum + cat.rating, 0) / review.reviewCategory.length
          : review.rating || 0
      })).sort((a, b) => new Date(a.date) - new Date(b.date))
    }));

    res.json(propertyPerformance);
  } catch (error) {
    console.error('Error fetching property analytics:', error);
    res.status(500).json({ error: 'Failed to fetch property analytics' });
  }
});

// GET /api/reviews/google - Google Reviews integration (exploration)
app.get('/api/reviews/google', async (req, res) => {
  try {
    // This is a placeholder for Google Reviews integration
    // In a real implementation, you would:
    // 1. Use Google Places API to fetch reviews
    // 2. Normalize the data to match your review structure
    // 3. Handle rate limiting and API quotas
    
    const googleReviewsNote = {
      status: 'exploration',
      message: 'Google Reviews integration is being explored',
      findings: [
        'Google Places API provides access to Google reviews',
        'Rate limits apply (requires careful quota management)',
        'Reviews are read-only (cannot be modified)',
        'Limited to 5 most recent reviews per place',
        'Requires valid Google Cloud Platform account and API key',
        'Place IDs need to be obtained for each property'
      ],
      implementation: {
        feasible: true,
        complexity: 'medium',
        requirements: [
          'Google Cloud Platform account',
          'Places API enabled',
          'Valid API key with sufficient quota',
          'Place ID mapping for each property'
        ]
      },
      next_steps: [
        'Obtain Google Cloud Platform credentials',
        'Map property addresses to Google Place IDs',
        'Implement rate limiting and caching',
        'Create data normalization layer'
      ]
    };

    res.json(googleReviewsNote);
  } catch (error) {
    console.error('Error with Google Reviews exploration:', error);
    res.status(500).json({ error: 'Failed to explore Google Reviews integration' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, async () => {
  await loadReviews();
  console.log(`Reviews API server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET /api/reviews/hostaway - Fetch normalized reviews');
  console.log('  PATCH /api/reviews/:id/approval - Update review approval');
  console.log('  GET /api/analytics/properties - Get property performance');
  console.log('  GET /api/reviews/google - Google Reviews exploration');
  console.log('  GET /api/health - Health check');
});