import express from "express";
import { createTimeSlot, deletedShift, getAllTimeSlots, getSingleSlot, updateTimeSlot } from "../Controllers/TimeSlotController.js";


const router = express.Router();

router.post("/create", createTimeSlot);
router.get("/all", getAllTimeSlots);
router.get("/singleSlot/:id", getSingleSlot);
router.delete("/delete/:id", deletedShift);
router.put("/update/:id", updateTimeSlot);

export default router;
