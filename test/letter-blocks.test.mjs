import test from 'node:test';
import assert from 'node:assert/strict';
import { letterBlocks } from '../src/client/inbox/letter-blocks.ts';

function mail(bodyText) {
  return { bodyText, patch: { files: [] } };
}

test('diffstat blocks keep their line breaks instead of collapsing into prose', () => {
  const body = [
    'Commit body explaining the change.',
    '',
    'Signed-off-by: Dev <dev@example.com>',
    '---',
    ' drivers/gpu/drm/msm/msm_drv.c      | 18 ++++++++++++++',
    ' include/uapi/drm/msm_drm.h         |  1 +',
    ' 2 files changed, 19 insertions(+)',
    ' create mode 100644 include/uapi/drm/msm_drm.h',
    '',
  ].join('\n');
  const blocks = letterBlocks(mail(body));
  assert.equal(blocks[0].kind, 'prose');
  const diffstat = blocks.find((block) => block.text.includes('msm_drv.c'));
  assert.ok(diffstat);
  assert.equal(diffstat.kind, 'code');
  assert.ok(diffstat.text.includes('msm_drv.c'));
  assert.ok(diffstat.text.includes('\n'));
  assert.ok(diffstat.text.includes('2 files changed, 19 insertions(+)'));
  assert.ok(diffstat.text.includes('create mode 100644'));
});

test('prose before a diffstat stays prose', () => {
  const blocks = letterBlocks(mail('Plain prose line.\n drivers/a.c | 2 +-\n 1 file changed, 1 insertion(+)\n'));
  assert.equal(blocks[0].kind, 'prose');
  assert.ok(blocks.some((block) => block.kind === 'code' && block.text.includes('drivers/a.c')));
});
