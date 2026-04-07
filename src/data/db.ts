import { Mission } from "../models/mission.model";
import { Operative } from "../models/operative.model";

export const operatives: Operative[] = [];

export const missions: Mission[] = [
  {
    id: 1,
    mission: "Operation Deep Dive",
    status: "Active",
    objective: "Retrieve the stolen server drives."
  }
];