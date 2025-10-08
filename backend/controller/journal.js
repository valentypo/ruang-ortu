import Journal from "../models/Journal.js";

export const createNewEntry = async (req, res) => {
  try {
    const { date, age, height, weight, content } = req.body;
    if (!date || !age || !height || !weight) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = req.user;

    const newEntry = await Journal.create({
      userId: user._id,
      date,
      age,
      height,
      weight,
      content,
    });

    return res.status(201).json({
      message: "Journal entry created successfully",
      entry: newEntry,
    });
  } catch (error) {
    console.error("Error creating journal entry:", error);
    return res.status(500).json({ message: "Failed to create journal entry" });
  }
};

export const editEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, age, height, weight, content } = req.body;

    const updatedEntry = await Journal.findByIdAndUpdate(
      id,
      { date, age, height, weight, content },
      { new: true }
    );

    if (!updatedEntry) {
      return res.status(404).json({ message: "Entry not found" });
    }

    res.status(200).json({
      message: "Entry updated successfully",
      entry: updatedEntry,
    });
  } catch (error) {
    console.error("Error updating journal entry:", error);
    res.status(500).json({ message: "Failed to update journal entry" });
  }
};

export const deleteEntry = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEntry = await Journal.findByIdAndDelete(id);

    if (!deletedEntry) {
      return res.status(404).json({ message: "Entry not found" });
    }

    res.status(200).json({ message: "Entry deleted successfully" });
  } catch (error) {
    console.error("Error deleting journal entry:", error);
    res.status(500).json({ message: "Failed to delete journal entry" });
  }
};

export const getAllEntries = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    const entries = await Journal.find({ userId }).sort({ date: -1 });

    return res.status(200).json({
      message: "All journal entries fetched successfully",
      entries,
    });
  } catch (error) {
    console.error("Error fetching journal entries:", error);
    return res.status(500).json({ message: "Failed to fetch journal entries" });
  }
};

export const getLatestEntry = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }
    const latest = await Journal.findOne({ userId }).sort({ date: -1 });

    if (!latest) {
      return res.status(404).json({ message: "No journal entries found" });
    }

    res.status(200).json({ latest: latest });
  } catch (error) {
    console.error("Error fetching latest entry:", error);
    res.status(500).json({ message: "Server error" });
  }
};
