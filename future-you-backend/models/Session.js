const mongoose = require('mongoose');

const chatMessageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      enum: ['you', 'future'],
      required: true
    },
    text: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const sessionSchema = new mongoose.Schema({
  createdAt: {
    type: Date,
    default: Date.now
  },

  // ---------- METRICS ----------
  health: {
    sleepHours: Number,
    exerciseDaysPerWeek: Number,
    screenTimeHours: Number,
    importanceHealth: Number
  },

  learningCareer: {
    deepWorkHours: Number,
    distractionHours: Number,
    importanceCareer: Number,
    goalCareer: String
  },

  relationships: {
    familyFriendsHours: Number,
    aloneHours: Number,
    importanceRelationships: Number
  },

  moneyLifestyle: {
    savingPercent: Number,
    impulseSpendsPerWeek: Number,
    importanceMoney: Number
  },

  customHabits: [
    {
      name: String,
      frequencyPerWeek: Number,
      importance: Number
    }
  ],

  // ---------- DERIVED ----------
  insights: {
    type: [String],
    default: []
  },

  chatHistory: {
    type: [chatMessageSchema],
    default: []
  }
});

module.exports = mongoose.model('Session', sessionSchema);
