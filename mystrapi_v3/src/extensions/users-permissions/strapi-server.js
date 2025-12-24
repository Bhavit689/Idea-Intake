// /src/extensions/users-permissions/strapi-server.js

'use strict';

module.exports = (plugin) => {
  const originalCreateJwt = plugin.services.jwt.createJwt;

  plugin.services.jwt.createJwt = (payload, options = {}) => {
    // Fetch additional user info from DB
    return strapi.entityService.findOne('plugin::users-permissions.user', payload.id, {
      fields: ['username', 'email']
    }).then((user) => {
      const customPayload = {
        ...payload,
        username: user.username,
        email: user.email
      };

      return originalCreateJwt(customPayload, options);
    });
  };

  return plugin;
};
