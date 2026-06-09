import { module, test } from 'qunit';
import { visit, currentURL } from '@ember/test-helpers';
import { setupApplicationTest } from 'dummy/tests/helpers';

module('Acceptance | index', function (hooks) {
  setupApplicationTest(hooks);

  test('visiting /index', async function (assert) {
    await visit('/');

    assert.strictEqual(currentURL(), '/');
    assert
      .dom('[data-test-consumer-component]')
      .hasText('I come from the addon');
    assert
      .dom('[data-test-dummy-component]')
      .hasText('I exist only in the dummy app');
  });
});
