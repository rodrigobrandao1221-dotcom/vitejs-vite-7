const mongoose = require('mongoose');

const telefoneSchema = new mongoose.Schema({
  ddd: {
    type: String,
    required: true,
    maxlength: 2
  },
  numero: {
    type: String,
    required: true,
    maxlength: 9
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Telefone', telefoneSchema);
