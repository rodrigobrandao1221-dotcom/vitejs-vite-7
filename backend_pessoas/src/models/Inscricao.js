const mongoose = require('mongoose');

const inscricaoSchema = new mongoose.Schema({
  aluno: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Aluno',
    required: true
  },
  curso: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Curso',
    required: true
  },
  matricula: {
    type: String,
    required: true,
    unique: true
  },
  data_inscricao: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

inscricaoSchema.index({ aluno: 1, curso: 1 }, { unique: true });

module.exports = mongoose.model('Inscricao', inscricaoSchema);
