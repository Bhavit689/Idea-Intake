export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  // {
  //   name: 'strapi::cors',
  //   config: {
  //     headers: ['Content-Type', 'Authorization', 'x-user-name', 'x-user-email'],
  //   },
  // },
  {
    name: 'strapi::body',
    config: {
      formLimit: '100mb',
      jsonLimit: '100mb',
      textLimit: '100mb',
    },
  },
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
