// middleware/referral.js
export const referralMiddleware = (req, res, next) => {
  const ref = req.query.ref;
  if (ref) {
    res.cookie("ref", ref, { maxAge: 7 * 24 * 60 * 60 * 1000 }); // 7 days
  }
  next();
};
// middleware/referralCapture.js
export const referralCapture = (req, res, next) => {
  const ref = req.query.ref;
  if (ref) {
    res.cookie("os4u_ref", ref, {
      httpOnly: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }
  next();
};
