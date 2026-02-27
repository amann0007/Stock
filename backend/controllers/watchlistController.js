import User from '../models/User.js';

// Add to watchlist
export const addWatchlist = async (req, res) => {
  try {
    const { symbol } = req.body;
    const userId = req.user.userId;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.watchlist.includes(symbol.toUpperCase())) {
      return res.status(400).json({ message: 'Stock already in watchlist' });
    }

    user.watchlist.push(symbol.toUpperCase());
    await user.save();

    res.json({ 
      message: 'Stock added to watchlist',
      watchlist: user.watchlist 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Remove from watchlist
export const removeWatchlist = async (req, res) => {
  try {
    const { symbol } = req.body;
    const userId = req.user.userId;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.watchlist = user.watchlist.filter(s => s !== symbol.toUpperCase());
    await user.save();

    res.json({ 
      message: 'Stock removed from watchlist',
      watchlist: user.watchlist 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get watchlist
export const getWatchlist = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ watchlist: user.watchlist });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export default { addWatchlist, removeWatchlist, getWatchlist };
