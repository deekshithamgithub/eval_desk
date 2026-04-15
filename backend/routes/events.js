const router = require("express").Router();
const Event = require("../models/Event");
const auth = require("../middleware/auth");

// Create Event
router.post("/", auth, async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json(event);
});

// Get Events
router.get("/", auth, async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// Add Score
// router.post("/:id/score", auth, async (req, res) => {
//   const { judge, score } = req.body;

//   const event = await Event.findById(req.params.id);
//   event.scores.push({ judge, score });

//   await event.save();
//   res.json(event);
// });

router.post("/:eventId/score/:participantIndex", auth, async (req, res) => {
  const { judge, score } = req.body;

  const event = await Event.findById(req.params.eventId);

  event.participants[req.params.participantIndex].scores.push({
    judge,
    score
  });

  await event.save();
  res.json(event);
});
//add participant
router.post("/:id/participant", auth, async (req, res) => {
  const { name } = req.body;

  const event = await Event.findById(req.params.id);
  event.participants.push({ name, scores: [] });

  await event.save();
  res.json(event);
});

module.exports = router;