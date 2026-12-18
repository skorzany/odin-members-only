export const redirectGuest = (redirectPath) => {
  return (req, res, next) => {
    if (req.user) return next();
    res.redirect(redirectPath);
  };
};

export const redirectUser = (redirectPath) => {
  return (req, res, next) => {
    if (req.user) return res.redirect(redirectPath);
    next();
  };
};
