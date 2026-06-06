const User = require('../models/User');

exports. approveVendor = async (req, res) => {
    const { vendorId } = req.params;
    const vendor = await User.findById(vendorId);

    if (!vendor || vendor.role !== 'vendor') {
        return res.status(404).json({ message: 'Vendor not found' });
    }

     vendor.status = 'approved';
     vendor.approvedAt = new Date();
     await vendor.save();
  // todo: send applroval email
     res.json({ 
        success: true,
        message: 'vendor approved successfully',
     });
}

