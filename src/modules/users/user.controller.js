import { Router } from "express";
import * as userService from "./user.service.js";

const router = Router();

// A- User APIs (2 Grades):[cite: 4]
// 1. Create a new user (using build and save) (make sure that the email does not exist before) (Don't forget to Handle validation errors). (0.5 Grade)[cite: 4]
router.post("/signup", async (req, res) => {
  try {
    const result = await userService.signup(req.body);
    return res.status(result.status).json({ message: result.message });
  } catch (error) {
    return res.status(400).json({
      message: "Validation error",
      error: error.errors ? error.errors.map((e) => e.message) : error.message,
    });
  }
});

// 2. Create or update based on PK and use skip validation option. (0.5 Grade)[cite: 4]
router.put("/:id", async (req, res) => {
  const result = await userService.upsertUser(req.params.id, req.body);
  return res.status(result.status).json({ message: result.message });
});

// 3. Write an API endpoint to find a user by their email address. (0.5 Grade)[cite: 4]
router.get("/by-email", async (req, res) => {
  const { email } = req.query;
  const result = await userService.getUserByEmail(email);
  if (result.status === 404) {
    return res.status(404).json({ message: result.message });
  }
  return res.status(200).json({ user: result.user });
});

// 4. Retrieve a user by their PK, excluding the "role" field from the response. (0.5 Grade)[cite: 4]
router.get("/:id", async (req, res) => {
  const result = await userService.getUserById(req.params.id);
  if (result.status === 404) {
    return res.status(404).json({ message: result.message });
  }
  return res.status(200).json(result.user);
});

export default router;