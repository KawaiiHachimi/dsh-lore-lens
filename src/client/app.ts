import { createElement } from 'react';
import { createLocaleBridge } from './i18n.js';
import { KernelPost } from './inbox/mailbox.js';
import { Icon } from './inbox/ui.js';

export function createPlugin() {
  return {
    inject: ['slots', 'locale'],
    apply(ctx: any) {
      const locale = createLocaleBridge(ctx);
      const main = () => createElement(KernelPost, { useLocale: locale.useLocale });
      const icon = ({ size = 19 }: { size?: number } = {}) =>
        createElement(Icon, { name: 'post', size, viewBox: '2.8 2.8 18.4 18.4' });
      ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'lore-lens' }, main));
      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          {
            name: 'sidebar.panellist',
            id: 'lore-lens',
            order: 6,
            label: () =>
              String(locale.localeSnapshot()?.active || 'en')
                .toLowerCase()
                .startsWith('zh')
                ? '内核透镜'
                : 'Lore Lens',
          },
          icon,
        ),
      );
    },
  };
}
