import ratelimit from "express-rate-limit";

const rateLimiter = ratelimit({
  windowMs: 10 * 60 * 1000,
  max: 5,

  message: {
    success: false,
    Msg: "Too many Request",
  },
});

export default rateLimiter;
