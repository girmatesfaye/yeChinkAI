// server/src/controllers/messageController.js
const Message = require("../models/Message");
const User = require("../models/User");
const { getSystemPrompt } = require("../utils/prompts");
const { generateText } = require("../services/addisAiService");
const generateSlug = require("../utils/generateSlug");

/**
 * @desc    Create a new message (Generate via AI)
 * @route   POST /api/v1/message/create
 * @access  Private
 */
exports.createMessage = async (req, res, next) => {
  const { recipientName, relationship, reason, tone, amount, theme } = req.body;

  try {
    // 1. Construct Prompts
    const systemPrompt = getSystemPrompt(tone);
    const userPrompt = `Write a SINGLE short SMS message in Amharic to my ${relationship} named ${recipientName}. I need ${amount} Birr because: ${reason}. IMPORTANT: Address them appropriately for a ${relationship} (e.g. use 'Agote' for Uncle, 'Etemye' for Aunt, 'Wendime' for Brother, etc.). Output ONLY the raw message text. Do not include any introductory text. Write directly in the Ethiopian alphabet (Fidel).`;

    // 2. Call AI Service
    const generatedContent = await generateText(systemPrompt, userPrompt);

    // 3. Deduct Credit (Atomic Operation)
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { credits: -1 } },
      { new: true }
    );

    // 4. Create message object
    const slug = generateSlug();
    const message = await Message.create({
      userId: req.user._id,
      slug,
      recipientName,
      relationship,
      originalReason: reason,
      generatedText: generatedContent,
      tone,
      amount,
      theme: theme || "Money Request",
    });

    res.status(201).json({
      success: true,
      generatedText: generatedContent,
      slug: message.slug,
      remainingCredits: updatedUser.credits,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single message by unique Slug (Public)
 * @route   GET /api/v1/message/:slug
 * @access  Public
 */
exports.getMessageBySlug = async (req, res, next) => {
  const { slug } = req.params;

  try {
    // 1. Find message
    // We populate 'userId' to get the sender's name and payment info (Telebirr number)
    const message = await Message.findOne({ slug }).populate(
      "userId",
      "name paymentAccount"
    );

    if (!message) {
      return res.status(404).json({ message: "Message not found or expired." });
    }

    // 2. Increment View Count (Analytics)
    message.views += 1;
    await message.save();

    // 3. Return data
    res.json({
      senderName: message.userId.name,
      paymentInfo: message.userId.paymentAccount, // { provider: 'Telebirr', number: '...' }
      recipientName: message.recipientName,
      generatedText: message.generatedText,
      amount: message.amount,
      theme: message.theme,
      createdAt: message.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all messages created by the logged-in user (History)
 * @route   GET /api/v1/message/history
 * @access  Private
 */
exports.getUserHistory = async (req, res, next) => {
  try {
    const messages = await Message.find({ userId: req.user._id })
      .sort({ createdAt: -1 }) // Newest first
      .select("recipientName slug amount createdAt views tone");

    res.json(messages);
  } catch (error) {
    next(error);
  }
};
