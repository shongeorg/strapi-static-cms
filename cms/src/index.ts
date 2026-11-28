import type { Core } from '@strapi/strapi';

// The Astro build reads the public REST API. Grant read-only access to the
// content types it consumes so a fresh local stack works without extra admin
// clicks. No create/update/delete actions are added.
const PUBLIC_READ_ACTIONS = [
  'api::dog-category.dog-category.find',
  'api::dog-category.dog-category.findOne',
  'api::dog-breed.dog-breed.find',
  'api::dog-breed.dog-breed.findOne',
  'api::dog-attr.dog-attr.find',
  'api::dog-attr.dog-attr.findOne',
  'api::post.post.find',
  'api::post.post.findOne',
  'api::article-category.article-category.find',
  'api::article-category.article-category.findOne',
  'api::health-topic.health-topic.find',
  'api::health-topic.health-topic.findOne',
  'api::nutrition-guide.nutrition-guide.find',
  'api::nutrition-guide.nutrition-guide.findOne',
  'api::training-guide.training-guide.find',
  'api::training-guide.training-guide.findOne',
  'api::glossary-term.glossary-term.find',
  'api::glossary-term.glossary-term.findOne',
  'api::breed-comparison.breed-comparison.find',
  'api::breed-comparison.breed-comparison.findOne',
  'api::calculator.calculator.find',
  'api::calculator.calculator.findOne',
  'api::site-setting.site-setting.find',
];

async function ensureUkrainianLocale(strapi: Core.Strapi) {
  const existing = await strapi.db.query('plugin::i18n.locale').findOne({ where: { code: 'uk' } });
  if (existing) return;

  await strapi.db.query('plugin::i18n.locale').create({
    data: { code: 'uk', name: 'Ukrainian (uk)' },
  });
  strapi.log.info('[dogpedia] Added the uk content locale.');
}

async function grantPublicReadAccess(strapi: Core.Strapi) {
  const role = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!role) {
    strapi.log.warn('[dogpedia] Public role not found; REST read permissions were not applied.');
    return;
  }

  const permissions = await strapi.db.query('plugin::users-permissions.permission').findMany({
    where: { role: role.id },
    select: ['action'],
  });
  const existing = new Set(permissions.map((permission) => permission.action));
  const missing = PUBLIC_READ_ACTIONS.filter((action) => !existing.has(action));

  await Promise.all(
    missing.map((action) =>
      strapi.db.query('plugin::users-permissions.permission').create({
        data: { action, role: role.id },
      }),
    ),
  );

  if (missing.length > 0) {
    strapi.log.info(`[dogpedia] Enabled ${missing.length} public read-only REST action(s).`);
  }
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await ensureUkrainianLocale(strapi);
    await grantPublicReadAccess(strapi);
  },
};
