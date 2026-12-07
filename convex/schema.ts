import { defineSchema, defineTable } from "convex/server";

import { tasks } from "./tasks/schema";

export default defineSchema({
  users: defineTable({}),
  tasks,
});
