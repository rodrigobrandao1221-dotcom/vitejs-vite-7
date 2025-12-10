const mongoose = require('mongoose');

const enderecoSchema = new mongoose.Schema({
  cep: {
    type: String,
    required: true
  },
  logradouro: {
    type: String,
    required: true
  },
  bairro: {
    type: String,
    required: true
  },
  cidade: {
    type: String,
    required: true
  },
  uf: {
    type: String,
    required: true,
    maxlength: 2
  },
  regiao: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Endereco', enderecoSchema);
