console.log("✔️ Custom GraphQL schema for 'idea' loaded.");

export default {
  typeDefs: `
    type StatusCount {
      name: String
      value: Int
    }

    extend type Query {
      statusCounts: [StatusCount]
    }
  `,
  resolvers: {
    Query: {
      statusCounts: {
        resolve: async (_parent, _args, context) => {
          console.log('✅ Resolver HIT');

          const ideas = await context.strapi.entityService.findMany('api::idea.idea', {
            fields: ['ideaStatus'],
            pagination: { pageSize: 1000 },
          });

          const counts = ideas.reduce((acc, idea) => {
            const status = idea.ideaStatus || 'Unknown';
            acc[status] = (acc[status] || 0) + 1;
            return acc;
          }, {} as Record<string, number>);

          return Object.entries(counts).map(([name, value]) => ({ name, value }));
        },
      },
    },
  },
};
