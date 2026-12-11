import { createElement } from 'react';
import { createLocaleBridge } from './i18n.js';
import { KernelPost } from './inbox/mailbox.js';
import { Icon } from './inbox/ui.js';

export function createPlugin() {
  return {
    inject: ['slots', 'locale', 'sidebarRightTabs'],
    apply(ctx: any) {
      const locale = createLocaleBridge(ctx);
      const main = () => createElement(KernelPost, { useLocale: locale.useLocale });
      const title = () =>
        String(locale.localeSnapshot()?.active || 'en')
          .toLowerCase()
          .startsWith('zh')
          ? '内核透镜'
          : 'Lore Lens';
      const icon = ({ size = 19 }: { size?: number } = {}) =>
        createElement(Icon, { name: 'post', size, viewBox: '2.8 2.8 18.4 18.4' });
      ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'lore-lens' }, main));
      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          {
            name: 'sidebar.panellist',
            id: 'lore-lens',
            order: 6,
            label: title,
          },
          icon,
        ),
      );
      const rightTabId = 'dsh-lore-lens/sidebar';
      const rightTabKind = 'lore-lens';
      // Dockable companion tab: the same reader sized for the right column, so
      // mail stays readable beside the conversation.
      ctx.effect(() =>
        ctx.sidebarRightTabs.register({
          id: rightTabId,
          kind: rightTabKind,
          priority: 'extension',
          title,
          guide: [
            {
              id: 'lore-lens.mail',
              order: 41,
              title,
              description: () =>
                String(locale.localeSnapshot()?.active || 'en')
                  .toLowerCase()
                  .startsWith('zh')
                  ? '浏览上游邮件、补丁系列与 AI 解读'
                  : 'Read upstream mail, patch series and AI analysis',
              icon,
            },
          ],
        }),
      );
      ctx.slots.inject('sidebar.right.pane.tab', () =>
        ctx.slots.register(
          { name: 'sidebar.right.pane.tab', key: rightTabId },
          () => createElement(KernelPost, { useLocale: locale.useLocale }),
        ),
      );
      ctx.slots.inject('sidebar.right.pane.tab.title', () =>
        ctx.slots.register(
          { name: 'sidebar.right.pane.tab.title', key: rightTabId },
          () => createElement('span', null, title()),
        ),
      );
    },
  };
}
