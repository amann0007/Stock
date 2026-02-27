import Transaction from '../models/Transaction.js';
import User from '../models/User.js';

// Submit buy/sell request
export const submitTransaction = async (req, res) => {
  try {
    const { symbol, type, quantity, price } = req.body;
    const userId = req.user.userId;

    console.log('Transaction request received:', { symbol, type, quantity, price, userId });

    // Validation
    if (!symbol || !type || !quantity || !price) {
      console.error('Validation failed. Missing fields:', { symbol: !!symbol, type: !!type, quantity: !!quantity, price: !!price });
      return res.status(400).json({ message: 'All fields are required (symbol, type, quantity, price)' });
    }

    if (typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ message: 'Quantity must be a positive number' });
    }

    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({ message: 'Price must be a positive number' });
    }

    if (!['buy', 'sell'].includes(type)) {
      return res.status(400).json({ message: 'Invalid transaction type. Must be "buy" or "sell"' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const totalAmount = quantity * price;

    // For buy, check if user has sufficient balance
    if (type === 'buy' && user.balance < totalAmount) {
      return res.status(400).json({ 
        message: `Insufficient balance. Required: $${totalAmount.toFixed(2)}, Available: $${user.balance.toFixed(2)}` 
      });
    }

    // Create transaction
    const transaction = new Transaction({
      userId,
      username: user.username,
      symbol: symbol.toUpperCase(),
      type,
      quantity,
      price,
      totalAmount,
      status: 'pending'
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction submitted for approval',
      transaction
    });
  } catch (error) {
    console.error('submitTransaction error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user transactions
export const getUserTransactions = async (req, res) => {
  try {
    const userId = req.user.userId;
    const transactions = await Transaction.find({ userId }).sort({ createdAt: -1 });

    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all transactions (Admin)
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    res.json({ transactions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Approve transaction (Admin)
export const approveTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const adminId = req.user.userId;

    const transaction = await Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.status !== 'pending') {
      return res.status(400).json({ message: 'Transaction already processed' });
    }

    // Update user balance
    const user = await User.findById(transaction.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (transaction.type === 'buy') {
      user.balance -= transaction.totalAmount;
    } else if (transaction.type === 'sell') {
      user.balance += transaction.totalAmount;
    }

    await user.save();

    // Approve transaction
    transaction.status = 'approved';
    transaction.approvedBy = adminId;
    await transaction.save();

    res.json({
      message: 'Transaction approved',
      transaction
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Reject transaction (Admin)
export const rejectTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { reason } = req.body;
    const adminId = req.user.userId;

    const transaction = await Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.status !== 'pending') {
      return res.status(400).json({ message: 'Transaction already processed' });
    }

    // Reject transaction
    transaction.status = 'rejected';
    transaction.rejectionReason = reason || 'Rejected by admin';
    transaction.approvedBy = adminId;
    await transaction.save();

    res.json({
      message: 'Transaction rejected',
      transaction
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export default {
  submitTransaction,
  getUserTransactions,
  getAllTransactions,
  approveTransaction,
  rejectTransaction
};
