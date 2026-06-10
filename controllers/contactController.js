const Contact  =  "../models/Contact.js";

module.exports.createMessage = async (req, res) => {
  const msg = await Contact.create(req.body);
  res.json({ message: "Message stored", msg });
};

module.exports.getMessages = async (req, res) => {
  const msgs = await Contact.find();
  res.json(msgs);
};

module.exports.deleteMessage = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Message removed" });
};
