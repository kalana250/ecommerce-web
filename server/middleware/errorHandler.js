const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode
  let message    = err.message

  if (err.name === 'CastError')       { statusCode = 404; message = 'Not found' }
  if (err.code === 11000)             { statusCode = 400; message = 'Duplicate field' }
  if (err.name === 'ValidationError') {
    statusCode = 400
    message = Object.values(err.errors).map(e => e.message).join(', ')
  }

  res.status(statusCode).json({ error: message })
}

module.exports = errorHandler