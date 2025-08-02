const Ticket = require('../models/Ticket');

exports.createTicket = async (req, res) => {
  const ticket = new Ticket({ ...req.body, user: req.user.id });
  await ticket.save();
  res.status(201).json(ticket);
};

exports.getMyTickets = async (req, res) => {
  const tickets = await Ticket.find({ user: req.user.id }).populate('category');
  res.json(tickets);
};

exports.getAllTickets = async (req, res) => {
  const tickets = await Ticket.find().populate('user').populate('category');
  res.json(tickets);
};

exports.updateTicketStatus = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  ticket.status = req.body.status || ticket.status;
  ticket.assignedTo = req.body.assignedTo || ticket.assignedTo;
  await ticket.save();
  res.json(ticket);
};

exports.upvoteTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  ticket.downvotes.pull(req.user.id);
  if (!ticket.upvotes.includes(req.user.id)) ticket.upvotes.push(req.user.id);
  await ticket.save();
  res.json(ticket);
};

exports.downvoteTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  ticket.upvotes.pull(req.user.id);
  if (!ticket.downvotes.includes(req.user.id)) ticket.downvotes.push(req.user.id);
  await ticket.save();
  res.json(ticket);
};
