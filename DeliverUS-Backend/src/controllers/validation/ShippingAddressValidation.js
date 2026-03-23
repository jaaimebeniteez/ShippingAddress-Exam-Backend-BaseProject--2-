import { check } from 'express-validator'

const create = [
  // TODO
  check('alias').exists().isString().trim(),
  check('street').exists().isString().trim(),
  check('city').exists().isString().trim(),
  check('zipCode').exists().isString().trim(),
  check('province').exists().isString().trim(),
  check('userId').not().exists()
]

const update = [
  // TODO
  check('isDefault').exists().isBoolean(),
  check('userId').not().exists()
]

export { create, update }
