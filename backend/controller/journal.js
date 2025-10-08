import Journal from "../models/Journal.js";

export const createNewEntry = async (req, res) => {
  try {
    const { date, age, height, weight } = req.body;
    if (!date || !age || !height || !weight) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newEntry = await Journal.create({
      userId: decoded.userId,
      date,
      age,
      height,
      weight,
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

// export const editEntry = async(req, res) => {
//     try {
//         const {}
//     } catch (error) {

//     }
// }
