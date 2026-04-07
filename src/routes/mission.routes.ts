import { Router, Request, Response } from "express";
import { missions } from "../data/db";
import { authenticateBadge } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/rbac.middleware";

const router = Router();

router.get(
  "/active",
  authenticateBadge,
  authorizeRoles("FIELD_AGENT", "DIRECTOR"),
  (req: Request, res: Response) => {
    const activeMission = missions.find((mission) => mission.status === "Active");

    if (!activeMission) {
      res.status(404).json({
        error: "No active mission found."
      });
      return;
    }

    res.status(200).json(activeMission);
  }
);

router.delete(
  "/burn/:id",
  authenticateBadge,
  authorizeRoles("DIRECTOR"),
  (req: Request, res: Response) => {
    const missionId = Number(req.params.id);
    const missionIndex = missions.findIndex((mission) => mission.id === missionId);

    if (missionIndex === -1) {
      res.status(404).json({
        error: "Mission not found."
      });
      return;
    }

    missions.splice(missionIndex, 1);

    res.status(200).json({
      message: "Mission files successfully burned and wiped from the server."
    });
  }
);

export default router;