function isAuthenticated(req, res, next) {
  if (
    req.session && 
    req.session.token &&
    req.session.user && 
    req.session.user.role === 'Admin') {
    return next();
  }
  return res.redirect('/auth');
}

module.exports = isAuthenticated;