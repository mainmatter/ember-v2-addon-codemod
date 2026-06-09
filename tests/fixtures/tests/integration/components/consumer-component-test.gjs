import { module, test } from 'qunit';
import { setupRenderingTest } from 'dummy/tests/helpers';
import { render } from '@ember/test-helpers';
import ConsumerComponent from 'test-addon/components/consumer-component';

module('Integration | Component | consumer-component', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(<template><ConsumerComponent /></template>);

    assert.dom().hasText('I come from the addon');
  });
});
