const User = require("../models/User");
const Message = require("../models/Message");
const { getSystemPrompt } = require("../utils/prompts");
const { generateText } = require("../services/addisAiService");
const generateSlug = require("../utils/generateSlug");

exports.generateMessage = async (req, res) => {
  const { recipientName, relationship, reason, tone, amount } = req.body;

  try {
    // 1. Construct Prompts
    const systemPrompt = getSystemPrompt(tone);
    const userPrompt = `Write a message to my ${relationship} named ${recipientName}. I need ${amount} Birr because: ${reason}. Keep it short and convincing.`;

    // 2. Call AI Service
    const generatedContent = await generateText(systemPrompt, userPrompt);

    // 3. Deduct Credit (Atomic Operation)
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $inc: { credits: -1 } },
      { new: true }
    );

    // 4. Temporarily create message object (don't save to DB until user confirms?)
    // For MVP, we save it immediately so they can share.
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
    });

    res.json({
      success: true,
      message: generatedContent,
      slug: message.slug,
      remainingCredits: updatedUser.credits,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
