const scores = [];

const ScoreManager = {
  add: (data, id) => {
    scores.push({ ...data, id });
  },
  remove: (index) => {
    scores.splice(index, 1);
  },
  update: (id, data) => {
    const index = scores.findIndex((el) => el.id === id);
    if (index !== -1) {
      scores[index] = { ...data, id };
    }
  },
  getAll: () => scores,
};

export default ScoreManager;
