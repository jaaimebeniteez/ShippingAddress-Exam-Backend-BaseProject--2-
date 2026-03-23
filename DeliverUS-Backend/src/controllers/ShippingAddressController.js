import { ShippingAddress } from '../models/models.js'

const ShippingAddressController = {
  async index (req, res) {
    // TODO
    try {
      const shippingAddresses = await ShippingAddress.findAll(
        { where: { userId: req.user.id } })
      res.json(shippingAddresses)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async create (req, res) {
    // TODO
    try {
      const newShippingAddress = ShippingAddress.build(req.body)
      newShippingAddress.userId = req.user.id  // EN EL CASO DE QUE ES EL USER QUE INICIA SESIÓN, SI FUESE UNA RUTA CON NOMBRE ES PARAMETRS
      const shippingAddress = await newShippingAddress.save()
      res.json(shippingAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async update (req, res) {
    // TODO
    try {
      await ShippingAddress.update(req.body, { where: { id: req.params.shippingAddressId } })
      const updatedShippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)
      res.json(updatedShippingAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async destroy (req, res) {
    // TODO
    try {
      const result = await ShippingAddress.destroy({ where: { id: req.params.shippingAddressId } })
      let message = ''
      if (result === 1) {
        message = 'Sucessfuly deleted shipping address id.'
      } else {
        message = 'Could not delete shipping address.'
      }
      res.json(message)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async markDefault (req, res) {
    // TODO
    try {
      await ShippingAddress.update(
        { isDefault: false },
        { where: { userId: req.user.id } }
      )

      await ShippingAddress.update(
        { isDefault: true },
        { where: { id: req.params.shippingAddressId } }
      )

      const updatedShippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)
      return res.json(updatedShippingAddress)
    } catch (err) {
      return res.status(500).send(err)
    }
  }
}

export default ShippingAddressController
