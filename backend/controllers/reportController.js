import Order from '../models/Order.js';
import Customer from '../models/Customer.js';
import Product from '../models/Product.js';
import Report from '../models/Report.js';

export const generateReport = async (req, res) => {
  const { startDate, endDate } = req.body;
  const start = new Date(startDate);
  const end = new Date(endDate);

  try {
    const orders = await Order.aggregate([
      { $match: { date: { $gte: start, $lte: end } } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$amount' },
          totalOrders: { $sum: 1 },
          avgOrderValue: { $avg: '$amount' },
        },
      },
    ]);

    const topProducts = await Order.aggregate([
      { $match: { date: { $gte: start, $lte: end } } },
      { $group: { _id: '$productId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    const topCustomers = await Order.aggregate([
      { $match: { date: { $gte: start, $lte: end } } },
      { $group: { _id: '$customerId', totalSpent: { $sum: '$amount' } } },
      { $sort: { totalSpent: -1 } },
      { $limit: 5 },
    ]);

    const regionWiseStats = await Order.aggregate([
      { $match: { date: { $gte: start, $lte: end } } },
      { $group: { _id: '$region', revenue: { $sum: '$amount' }, orders: { $sum: 1 } } },
    ]);

    const categoryWiseStats = await Order.aggregate([
      { $match: { date: { $gte: start, $lte: end } } },
      {
        $lookup: {
          from: 'products',
          localField: 'productId',
          foreignField: '_id',
          as: 'product',
        },
      },
      { $unwind: '$product' },
      { $group: { _id: '$product.category', revenue: { $sum: '$amount' }, orders: { $sum: 1 } } },
    ]);

    const report = new Report({
      reportDate: new Date(),
      startDate: start,
      endDate: end,
      totalOrders: orders[0]?.totalOrders || 0,
      totalRevenue: orders[0]?.totalRevenue || 0,
      avgOrderValue: orders[0]?.avgOrderValue || 0,
      topProducts,
      topCustomers,
      regionWiseStats,
      categoryWiseStats,
    });

    await report.save();
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getReports = async (req, res) => {
  const reports = await Report.find().sort({ createdAt: -1 });
  res.json(reports);
};