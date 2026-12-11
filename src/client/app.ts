import { createElement } from 'react';
import { createLocaleBridge } from './i18n.js';
import { KernelPost } from './inbox/mailbox.js';
import { Icon } from './inbox/ui.js';
import { loadSidebarEntries, sidebarEntries, subscribeSidebarEntries } from './sidebar-prefs.js';

type Disposer = (() => void) | void | undefined;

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
      // The right sidebar prints larger glyphs; keep the box size but shrink the
      // artwork to 75% so it visually matches neighbouring sidebar icons.
      const rightIcon = ({ size = 19 }: { size?: number } = {}) =>
        createElement(Icon, { name: 'post', size, viewBox: '-0.2667 -0.2667 24.5333 24.5333' });
      ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'lore-lens' }, main));

      const dispose = (value: Disposer) => {
        if (typeof value === 'function') value();
      };
      let leftDisposer: Disposer;
      let leftRegistered = false;
      const syncLeft = () => {
        const visible = sidebarEntries().left;
        if (visible && !leftRegistered) {
          leftRegistered = true;
          leftDisposer =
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
        } else if (!visible && leftRegistered) {
          leftRegistered = false;
          dispose(leftDisposer);
          leftDisposer = undefined;
        }
      };

      const rightTabId = 'dsh-lore-lens/sidebar';
      let rightDisposer: Disposer;
      let rightRegistered = false;
      const syncRight = () => {
        const visible = sidebarEntries().right;
        if (visible && !rightRegistered) {
          rightRegistered = true;
          // Dockable companion tab: the same reader sized for the right column.
          rightDisposer = ctx.sidebarRightTabs.register({
            id: rightTabId,
            kind: 'lore-lens',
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
                icon: rightIcon,
              },
            ],
          });
        } else if (!visible && rightRegistered) {
          rightRegistered = false;
          dispose(rightDisposer);
          rightDisposer = undefined;
        }
      };

      ctx.slots.inject('sidebar.right.pane.tab', () =>
        ctx.slots.register(
          { name: 'sidebar.right.pane.tab', key: rightTabId },
          () => createElement(KernelPost, { useLocale: locale.useLocale, compact: true }),
        ),
      );
      ctx.slots.inject('sidebar.right.pane.tab.title', () =>
        ctx.slots.register(
          { name: 'sidebar.right.pane.tab.title', key: rightTabId },
          () =>
            createElement(
              'span',
              { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } },
              rightIcon({ size: 16 }),
              createElement('span', null, title()),
            ),
        ),
      );

      syncLeft();
      syncRight();
      void loadSidebarEntries();
      const unsubscribe = subscribeSidebarEntries(() => {
        syncLeft();
        syncRight();
      });
      ctx.effect(() => () => {
        unsubscribe();
        dispose(leftDisposer);
        dispose(rightDisposer);
      });
    },
  };
}
