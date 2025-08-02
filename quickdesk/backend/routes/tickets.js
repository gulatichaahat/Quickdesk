const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createTicket, getMyTickets, getAllTickets, updateTicketStatus,
  upvoteTicket, downvoteTicket
} = require('../controllers/ticketController');
const { addComment, getComments } = require('../controllers/commentController');

router.post('/', auth, createTicket);
router.get('/my', auth, getMyTickets);
router.get('/', auth, getAllTickets);
router.put('/:id', auth, updateTicketStatus);
router.post('/:id/upvote', auth, upvoteTicket);
router.post('/:id/downvote', auth, downvoteTicket);

// Comments
router.post('/:ticketId/comments', auth, addComment);
router.get('/:ticketId/comments', auth, getComments);

module.exports = router;
