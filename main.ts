// The funniest excuse for skipping the gym, assembled from three
// perfectly reasonable obstacles that all struck on the same day.
// The couch, it should be noted, has now involved lawyers.
import * as fs from "node:fs";

const obstacles = [
  "my workout clothes were in the wash",
  "my motivation expired last Tuesday",
  "the couch filed a restraining order",
];

const line = `I would have gone to the gym, but ${obstacles[0]}, ${obstacles[1]}, and ${obstacles[2]}.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
