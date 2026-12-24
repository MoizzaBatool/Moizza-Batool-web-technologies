function requireAdmin(req, res, next) {
  if (req.session.isAdmin) {
    res.set("Cache-Control", "no-store");
    res.locals.showLogout = true;
    return next();
  }
  req.flash("error", "Please log in first");
  res.redirect("/admin/login");
}

module.exports = { requireAdmin };
