/**
 * @jest-environment node
 */
import { withPlugins, type ConfigPlugin } from '@expo/config-plugins';
import path from 'node:path';

const projectRoot = path.resolve(__dirname, '../..');

const createConfig = () => ({
  name: 'app',
  slug: 'app',
  _internal: { projectRoot },
});

describe('Expo config plugin', () => {
  it.each<[string, Parameters<typeof withPlugins>[1][number]]>([
    ['listed by path', './app.plugin.js'],
    ['listed with props', ['./app.plugin.js', {}]],
    [
      'passed as a function',
      require('../../app.plugin.js') as ConfigPlugin<unknown>,
    ],
  ])('returns the config unchanged when %s', (_case, plugin) => {
    const config = createConfig();

    const result = withPlugins(config, [plugin]);

    expect(result).toBe(config);
    expect(result).toEqual(createConfig());
  });
});
