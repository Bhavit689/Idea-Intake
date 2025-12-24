// path: src/api/idea/content-types/idea/lifecycles.js

let previousData = new Map();

module.exports = {
  async beforeUpdate(event) {
    const { where } = event.params;

    if (where?.id) {
      const existing = await strapi.entityService.findOne(
        "api::idea.idea",
        where.id,
        { fields: ["ideaStatus", "name", "email"] }
      );

      if (existing) {
        previousData.set(where.id, {
          ideaStatus: existing.ideaStatus,
          username: existing.name,
          email: existing.email,
        });
      }
    }
  },

  async afterUpdate(event) {
    const { result } = event;

    const ideaId = result.id;
    const newStatus = result.ideaStatus;
    const previous = previousData.get(ideaId);

    strapi.log.info(`🔄 Old: ${previous}, New: ${newStatus}`);

    if (previous && previous !== newStatus) {
      await strapi.entityService.create("api::status-history.status-history", {
        data: {
          fromStatus: previous.ideaStatus,
          toStatus: newStatus,
          changedAt: new Date(),
          idea: ideaId,
          changedByUserName: previous.username || "System",
          changedByEmail: previous.email,
        },
        
      });

      strapi.log.info(
        `✅ Status history created for idea ${ideaId}: ${previous} → ${newStatus}`
      );
    }

    // cleanup
    previousData.delete(ideaId);
  },
};
