const express = require("express");
const { body, validationResult } = require("express-validator");
const JobRequest = require("../models/JobRequest");
const { protect } = require("../middleware/auth");

const router = express.Router();

/**
 * GET /api/jobs
 * List all jobs with optional filters: ?category=, ?status=, ?search=
 */
router.get("/", async (req, res, next) => {
  try {
    const { category, status, search } = req.query;
    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (status) {
      filter.status = status;
    }

    // Bonus: keyword search across title and description
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const jobs = await JobRequest.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/jobs/:id
 * Fetch a single job by ID
 */
router.get("/:id", async (req, res, next) => {
  try {
    const job = await JobRequest.findById(req.params.id);

    if (!job) {
      const error = new Error("Job request not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/jobs
 * Create a new job request with validation
 */
router.post(
  "/",
  protect,
  [
    body("title")
      .notEmpty()
      .withMessage("Title is required")
      .trim()
      .isLength({ max: 150 })
      .withMessage("Title cannot exceed 150 characters"),
    body("description")
      .notEmpty()
      .withMessage("Description is required")
      .trim()
      .isLength({ max: 2000 })
      .withMessage("Description cannot exceed 2000 characters"),
    body("category")
      .optional()
      .isIn(["Plumbing", "Electrical", "Painting", "Joinery", "General"])
      .withMessage("Invalid category"),
    body("contactEmail")
      .optional({ values: "falsy" })
      .isEmail()
      .withMessage("Please provide a valid email address")
      .normalizeEmail(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array().map((e) => ({
            field: e.path,
            message: e.msg,
          })),
        });
      }

      const { title, description, category, location, contactName, contactEmail } = req.body;

      const job = await JobRequest.create({
        title,
        description,
        category,
        location,
        contactName,
        contactEmail,
        user: req.user.id,
      });

      res.status(201).json({
        success: true,
        data: job,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * PATCH /api/jobs/:id
 * Update status only
 */
router.patch(
  "/:id",
  [
    body("status")
      .notEmpty()
      .withMessage("Status is required")
      .isIn(["Open", "In Progress", "Closed"])
      .withMessage("Status must be Open, In Progress, or Closed"),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array().map((e) => ({
            field: e.path,
            message: e.msg,
          })),
        });
      }

      const job = await JobRequest.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true, runValidators: true }
      );

      if (!job) {
        const error = new Error("Job request not found");
        error.statusCode = 404;
        throw error;
      }

      res.status(200).json({
        success: true,
        data: job,
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * DELETE /api/jobs/:id
 * Delete a job request
 */
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const job = await JobRequest.findById(req.params.id);

    if (!job) {
      const error = new Error("Job request not found");
      error.statusCode = 404;
      throw error;
    }

    if (job.user && job.user.toString() !== req.user.id) {
      const error = new Error("Not authorized to delete this job request");
      error.statusCode = 401;
      throw error;
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job request deleted successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
