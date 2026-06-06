const express = require ('express');
const router = express.Router();
const restrictTo = require ('../middlewares/auth');


// all admin routes protected + only admin access
router.use(protect, restrictTo('admin'));

// vendor menagerment routes
router.get('/vendors/all',getPendingVendors);
