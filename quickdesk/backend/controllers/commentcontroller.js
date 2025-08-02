const Comment = require('../models/Comment');

exports.addComment = async (req, res) => {
  const comment = new Comment({
    ticket: req.params.ticketId,
    user: req.user.id,
    text: req.body.text
  });
  await comment.save();
  res.status(201).json(comment);
};

exports.getComments = async (req, res) => {
  const comments = await Comment.find({ ticket: req.params.ticketId }).populate('user');
  res.json(comments);
};
