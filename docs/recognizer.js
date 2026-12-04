// Set mode to "live" when this adapter actually uses the game's recognizer.
export const recognizer = {
  mode: "demo",
  recognize(_drawing) {
    return { label: "X" };
  },
};
